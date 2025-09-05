from flask import Flask, jsonify, request
from flask_cors import CORS
import pandas as pd
import pickle

app = Flask(__name__)
CORS(app)

new_df = pd.read_csv('movies.csv')
similarity = pickle.load(open('similarity.pkl', 'rb'))

titles = new_df['title'].sort_values().tolist()

def recommend(movie):
    res = []
    movie_index = new_df[new_df['title'] == movie].index[0]
    distance = similarity[movie_index]
    movie_list = sorted(list(enumerate(distance)), reverse=True, key=lambda x: x[1])[1:6]
    
    for i in movie_list:
        res.append(str(new_df.iloc[i[0]].id))
    return res

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data_received = request.json
        if data_received:
            input_data = data_received.get('data')
            res = recommend(input_data)
            return jsonify({'message': 'Success', 'data': res})
        else:
            return jsonify({'message': 'No data received'})
    except Exception as e:
        return jsonify({'message': str(e)})
    
@app.route('/movies', methods=['GET'])
def get_movies():
    try:
        return jsonify({'message': 'Success', 'movies': titles})
    except Exception as e:
        return jsonify({'message': str(e)})

if __name__ == '__main__':
    app.run(debug=True)
