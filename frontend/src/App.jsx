import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Polyline, Popup, useMapEvents, Marker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { railwayAPI } from './services/api';
import './App.css';

// Fix default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Click to draw polyline component
function ClickToDraw({ isDrawing, onPointAdded, currentPoints, onFinishDrawing }) {
  useMapEvents({
    click(e) {
      if (isDrawing) {
        onPointAdded({ lat: e.latlng.lat, lng: e.latlng.lng });
      }
    },
  });

  return (
    <>
      {/* Show markers for current points */}
      {currentPoints.map((point, idx) => (
        <Marker key={idx} position={[point.lat, point.lng]} />
      ))}
      
      {/* Show preview line */}
      {currentPoints.length > 1 && (
        <Polyline
          positions={currentPoints.map(p => [p.lat, p.lng])}
          pathOptions={{ color: '#2196F3', weight: 4, dashArray: '10, 5' }}
        />
      )}
    </>
  );
}

function App() {
  const [railwayLines, setRailwayLines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPoints, setCurrentPoints] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    line_type: 'main',
    description: ''
  });

  // O'zbekiston markaziy koordinatalari
  const uzbekistanCenter = [41.2995, 69.2401];

  // Railway linelarni yuklash
  const loadRailwayLines = async () => {
    try {
      setLoading(true);
      const lines = await railwayAPI.getAllLines();
      setRailwayLines(lines);
    } catch (error) {
      console.error('Error loading railway lines:', error);
      alert('Xatolik yuz berdi. Iltimos qaytadan urinib ko\'ring.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRailwayLines();
  }, []);

  // Chizishni boshlash
  const startDrawing = () => {
    setIsDrawing(true);
    setCurrentPoints([]);
  };

  // Nuqta qo'shish
  const handlePointAdded = (point) => {
    setCurrentPoints([...currentPoints, point]);
  };

  // Chizishni tugatish
  const finishDrawing = () => {
    if (currentPoints.length < 2) {
      alert('Kamida 2 ta nuqta belgilang!');
      return;
    }
    setIsDrawing(false);
    setShowForm(true);
  };

  // Chizishni bekor qilish
  const cancelDrawing = () => {
    setIsDrawing(false);
    setCurrentPoints([]);
  };

  // Formni yuborish
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const lineData = {
        coordinates: currentPoints,
        name: formData.name,
        line_type: formData.line_type,
        description: formData.description
      };

      await railwayAPI.createLine(lineData);
      
      // Formni tozalash
      setShowForm(false);
      setFormData({ name: '', line_type: 'main', description: '' });
      setCurrentPoints([]);
      
      // Linelarni qayta yuklash
      await loadRailwayLines();
      
      alert('Temir yo\'l liniyasi muvaffaqiyatli saqlandi!');
    } catch (error) {
      console.error('Error saving railway line:', error);
      alert('Saqlashda xatolik yuz berdi. Iltimos qaytadan urinib ko\'ring.');
    }
  };

  // Lineni o'chirish
  const handleDelete = async (id) => {
    if (!window.confirm('Rostdan ham bu liniyani o\'chirmoqchimisiz?')) {
      return;
    }

    try {
      await railwayAPI.deleteLine(id);
      await loadRailwayLines();
      alert('Liniya muvaffaqiyatli o\'chirildi!');
    } catch (error) {
      console.error('Error deleting railway line:', error);
      alert('O\'chirishda xatolik yuz berdi.');
    }
  };

  // Formni bekor qilish
  const handleCancelForm = () => {
    setShowForm(false);
    setFormData({ name: '', line_type: 'main', description: '' });
    setCurrentPoints([]);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🚂 O'zbekiston Temir Yo'l Xaritasi</h1>
        <p>Xaritaga bosib temir yo'l liniyalarini belgilang</p>
      </header>

      <div className="content">
        <div className="map-container">
          <MapContainer 
            center={uzbekistanCenter} 
            zoom={6} 
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            <ClickToDraw 
              isDrawing={isDrawing}
              onPointAdded={handlePointAdded}
              currentPoints={currentPoints}
            />

            {/* Mavjud railway linelarni ko'rsatish */}
            {railwayLines.map((line) => {
              if (line.geometry && line.geometry.coordinates) {
                const positions = line.geometry.coordinates.map(coord => [coord[1], coord[0]]);
                return (
                  <Polyline
                    key={line.id}
                    positions={positions}
                    pathOptions={{ 
                      color: line.line_type === 'main' ? '#D32F2F' : '#FF6F00',
                      weight: 4,
                      opacity: 0.8
                    }}
                  >
                    <Popup>
                      <div className="popup-content">
                        <h3>{line.name || 'Nomsiz liniya'}</h3>
                        <p><strong>Turi:</strong> {line.line_type === 'main' ? 'Asosiy' : 'Tarmoq'}</p>
                        {line.description && <p>{line.description}</p>}
                        <button 
                          onClick={() => handleDelete(line.id)}
                          className="delete-btn"
                        >
                          O'chirish
                        </button>
                      </div>
                    </Popup>
                  </Polyline>
                );
              }
              return null;
            })}
          </MapContainer>

          {/* Drawing controls overlay */}
          {!showForm && (
            <div className="draw-controls">
              {!isDrawing ? (
                <button onClick={startDrawing} className="btn-start-draw">
                  ✏️ Chizishni boshlash
                </button>
              ) : (
                <div className="drawing-buttons">
                  <div className="points-count">
                    Nuqtalar: {currentPoints.length}
                  </div>
                  <button onClick={finishDrawing} className="btn-finish">
                    ✓ Tugatish
                  </button>
                  <button onClick={cancelDrawing} className="btn-cancel-draw">
                    ✕ Bekor qilish
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="sidebar">
          {!showForm ? (
            <div className="info-panel">
              <h2>Yo'riqnoma</h2>
              <ol>
                <li>"Chizishni boshlash" tugmasini bosing</li>
                <li>Xaritaga bosib nuqtalarni belgilang</li>
                <li>Kamida 2 ta nuqta belgilang</li>
                <li>"Tugatish" tugmasini bosing</li>
                <li>Formani to'ldiring va saqlang</li>
              </ol>

              <div className="stats">
                <h3>Statistika</h3>
                <p>Jami liniyalar: <strong>{railwayLines.length}</strong></p>
                <p>Asosiy liniyalar: <strong>{railwayLines.filter(l => l.line_type === 'main').length}</strong></p>
                <p>Tarmoq liniyalar: <strong>{railwayLines.filter(l => l.line_type === 'branch').length}</strong></p>
              </div>

              <div className="recent-lines">
                <h3>So'nggi liniyalar</h3>
                {railwayLines.slice(0, 5).map(line => (
                  <div key={line.id} className="line-item">
                    <span className="line-name">{line.name || 'Nomsiz'}</span>
                    <span className="line-type-badge">
                      {line.line_type === 'main' ? 'Asosiy' : 'Tarmoq'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="form-panel">
              <h2>Liniya haqida ma'lumot</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Nomi:</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Masalan: Toshkent-Samarqand"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Turi:</label>
                  <select
                    value={formData.line_type}
                    onChange={(e) => setFormData({ ...formData, line_type: e.target.value })}
                  >
                    <option value="main">Asosiy yo'l</option>
                    <option value="branch">Tarmoq yo'l</option>
                    <option value="industrial">Sanoat yo'li</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Tavsif:</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Qo'shimcha ma'lumot..."
                    rows="3"
                  />
                </div>

                <div className="form-group">
                  <p className="coordinate-info">
                    Nuqtalar soni: <strong>{currentPoints.length}</strong>
                  </p>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-primary">Saqlash</button>
                  <button type="button" onClick={handleCancelForm} className="btn-secondary">
                    Bekor qilish
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
