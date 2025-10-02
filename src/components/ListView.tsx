import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchPokemonList } from '../services/api';
import { Pokemon } from '../types/Pokemon';
import './ListView.css';

const ListView: React.FC = () => {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [filteredList, setFilteredList] = useState<Pokemon[]>([]);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'id'>('id');
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const navigate = useNavigate();

  useEffect(() => {
    fetchPokemonList().then(data => {
      setPokemonList(data);
      setFilteredList(data);
    });
  }, []);

  useEffect(() => {
    let result = pokemonList.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    result.sort((a, b) => {
      const val = sortBy === 'name' ? a.name.localeCompare(b.name) : a.id - b.id;
      return order === 'asc' ? val : -val;
    });
    setFilteredList(result);
  }, [search, sortBy, order, pokemonList]);

  return (
    <div className="list-view">
      <h1>Pokemon List</h1>
      <div className="controls">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)}>
          <option value="id">ID</option>
          <option value="name">Name</option>
        </select>
        <select value={order} onChange={(e) => setOrder(e.target.value as any)}>
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>
      <div className="list">
        {filteredList.map(p => (
          <div key={p.id} className="item" onClick={() => navigate(`/pokemon/${p.id}`)}>
            <span>#{p.id}</span>
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <div className="types">
              {p.types.map(t => <span key={t} className={`type ${t}`}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListView;