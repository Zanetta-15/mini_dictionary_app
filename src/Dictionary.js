import React, { useState } from "react";
import axios from 'axios';
import './styles.css';

function Dictionary() {
  const [word, setWord] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (!word) return;
    try {
      const res = await axios.get(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
      setResult(res.data[0]);
      setError('');
    } catch (err) {
      setResult(null);
      setError("Word not found, try another one!");
    }
  };

  return (
    <div className="app-container">
      <div className="dictionary-container">
        <div className="search-bar">
          <input
            type="text"
            value={word}
            onChange={(e) => setWord(e.target.value)}
            placeholder="Enter a word"
          />
          <button onClick={handleSearch}>Search</button>
        </div>

        {error && <p className="error">{error}</p>}

        {result && (
          <div className="definition">
            <h2>{result.word}</h2>
            {result.phonetics[0]?.text && (
              <p><strong>Pronunciation:</strong> {result.phonetics[0].text}</p>
            )}
            {result.meanings.map((meaning, idx) => (
              <div key={idx}>
                <p><strong>{meaning.partOfSpeech}:</strong> {meaning.definitions[0].definition}</p>
                {meaning.definitions[0].example && (
                  <p><em>Example:</em> "{meaning.definitions[0].example}"</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dictionary;
