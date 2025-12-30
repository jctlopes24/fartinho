import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TrainerLayout from '../components/TrainerLayout/TrainerLayout';
import './TrainerEditProfile.scss';

export default function TrainerEditProfile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  // Lista pré-definida de especializações
  const specializationsList = [
    "Musculação", "Cardio", "Funcional", "Yoga", "Crossfit", 
    "Pilates", "Reabilitação", "HIIT", "Artes Marciais", "Natação"
  ];

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    specialization: [], // Array para as etiquetas
    experience: '',
    bio: '',
    hourlyRate: ''
  });

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch('/api/users/profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok) {
          const u = data.data.user;
          setFormData({
            firstName: u.firstName || '',
            lastName: u.lastName || '',
            phone: u.phone || '',
            specialization: u.specialization || [], 
            experience: u.experience || '',
            bio: u.bio || '',
            hourlyRate: u.hourlyRate || ''
          });
        }
      } catch (err) { setError('Erro ao carregar dados'); }
      finally { setLoading(false); }
    };
    fetchProfile();
  }, [token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Função para adicionar/remover especialização ao clicar
  const toggleSpecialization = (spec) => {
    setFormData(prev => {
      const current = prev.specialization;
      if (current.includes(spec)) {
        return { ...prev, specialization: current.filter(s => s !== spec) };
      } else {
        return { ...prev, specialization: [...current, spec] };
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          experience: Number(formData.experience),
          hourlyRate: Number(formData.hourlyRate)
        })
      });

      if (!res.ok) throw new Error('Erro ao atualizar');
      
      setSuccessMessage('Perfil atualizado com sucesso!');
      setTimeout(() => navigate('/trainer/profile'), 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <TrainerLayout><div className="loading">Carregando...</div></TrainerLayout>;

  return (
    <TrainerLayout>
      <div className="trainer-edit-profile">
        <div className="edit-header">
          <h1>Editar Perfil Profissional</h1>
        </div>

        {error && <div className="message error">{error}</div>}
        {successMessage && <div className="message success">{successMessage}</div>}

        <form onSubmit={handleSubmit} className="edit-form">
          <div className="form-section">
            <h2 className="section-title">Dados Pessoais</h2>
            <div className="form-row">
              <div className="form-group">
                <label>Nome</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Apelido</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-title">Especializações</h2>
            <p className="section-subtitle">Selecione as suas áreas de atuação:</p>
            <div className="specialization-selector">
              {specializationsList.map(spec => (
                <button
                  key={spec}
                  type="button"
                  className={`spec-pill ${formData.specialization.includes(spec) ? 'active' : ''}`}
                  onClick={() => toggleSpecialization(spec)}
                >
                  {spec}
                  {formData.specialization.includes(spec) ? <span className="icon">✓</span> : <span className="icon">+</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-title">Currículo e Valores</h2>
            <div className="form-row">
              <div className="form-group">
                <label>Anos de Experiência</label>
                <input type="number" name="experience" value={formData.experience} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Preço por Hora (€)</label>
                <input type="number" name="hourlyRate" value={formData.hourlyRate} onChange={handleChange} />
              </div>
            </div>
            <div className="form-group">
              <label>Sobre Mim / Metodologia</label>
              <textarea name="bio" value={formData.bio} onChange={handleChange} rows="4" />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={() => navigate('/trainer/profile')} className="btn btn-cancel">Cancelar</button>
            <button type="submit" className="btn btn-save" disabled={saving}>
              {saving ? 'A guardar...' : 'Guardar Alterações'}
            </button>
          </div>
        </form>
      </div>
    </TrainerLayout>
  );
}