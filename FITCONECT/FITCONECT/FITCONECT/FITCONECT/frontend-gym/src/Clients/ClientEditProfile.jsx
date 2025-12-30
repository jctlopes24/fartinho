import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ClientLayout from '../components/ClientLayout/ClientLayout';
import './ClientEditProfile.scss';

export default function ClientEditProfile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    city: '',
    postalCode: '',
    emergencyContact: '',
    emergencyPhone: '',
    bio: ''
  });

  const token = localStorage.getItem('token');

  // Carregar dados do perfil
  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await fetch('/api/users/profile', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (!res.ok) {
          throw new Error('Erro ao carregar perfil');
        }

        const data = await res.json();
        const user = data.data?.user || data.data;

        console.log('Perfil carregado:', user);

        // Preencher formulário com dados existentes
        setFormData({
          firstName: user.firstName || '',
          lastName: user.lastName || '',
          email: user.email || '',
          phone: user.phone || '',
          dateOfBirth: user.dateOfBirth ? user.dateOfBirth.split('T')[0] : '',
          gender: user.gender || '',
          address: user.address || '',
          city: user.city || '',
          postalCode: user.postalCode || '',
          emergencyContact: user.emergencyContact || '',
          emergencyPhone: user.emergencyPhone || '',
          bio: user.bio || ''
        });

      } catch (err) {
        console.error(' Erro ao carregar perfil:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token, navigate]);

  // Atualizar campo do formulário
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpar mensagens ao editar
    if (error) setError(null);
    if (successMessage) setSuccessMessage('');
  };

  // Salvar alterações do perfil
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccessMessage('');

    try {
      console.log(' Enviando atualização de perfil:', formData);

      const res = await fetch('/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const result = await res.json();
      console.log(' Resposta da API:', result);

      if (!res.ok) {
        throw new Error(result.message || 'Erro ao atualizar perfil');
      }

      setSuccessMessage(' Perfil atualizado com sucesso!');
      
      // Redirecionar após 1.5 segundos
      setTimeout(() => {
        navigate('/client/profile');
      }, 1500);

    } catch (err) {
      console.error(' Erro ao atualizar perfil:', err);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Cancelar e voltar
  const handleCancel = () => {
    navigate('/client/profile');
  };

  if (loading) {
    return (
      <ClientLayout>
        <div className="client-edit-profile">
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Carregando perfil...</p>
          </div>
        </div>
      </ClientLayout>
    );
  }

  return (
    <ClientLayout>
      <div className="client-edit-profile">
        {/* Header */}
        <div className="edit-header">
          <h1> Editar Perfil</h1>
          <p>Atualize as suas informações pessoais</p>
        </div>

        {/* Mensagens */}
        {error && (
          <div className="alert alert-error">
             {error}
          </div>
        )}

        {successMessage && (
          <div className="alert alert-success">
            {successMessage}
          </div>
        )}

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="edit-form">
          
          {/* Informações Básicas */}
          <div className="form-section">
            <h2 className="section-title">Informações Básicas</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">Primeiro Nome *</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  placeholder="Seu primeiro nome"
                />
              </div>

              <div className="form-group">
                <label htmlFor="lastName">Último Nome *</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  placeholder="Seu último nome"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="seu.email@exemplo.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Telefone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="912345678"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="dateOfBirth">Data de Nascimento</label>
                <input
                  type="date"
                  id="dateOfBirth"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="gender">Género</label>
                <select
                  id="gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="">Selecione...</option>
                  <option value="male">Masculino</option>
                  <option value="female">Feminino</option>
                  <option value="other">Outro</option>
                </select>
              </div>
            </div>
          </div>

          {/* Morada */}
          <div className="form-section">
            <h2 className="section-title"> Morada</h2>
            
            <div className="form-group">
              <label htmlFor="address">Endereço</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Rua, número, andar"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="postalCode">Código Postal</label>
                <input
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  placeholder="0000-000"
                />
              </div>

              <div className="form-group">
                <label htmlFor="city">Cidade</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Lisboa"
                />
              </div>
            </div>
          </div>

          {/* Contacto de Emergência */}
          <div className="form-section">
            <h2 className="section-title"> Contacto de Emergência</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="emergencyContact">Nome do Contacto</label>
                <input
                  type="text"
                  id="emergencyContact"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleChange}
                  placeholder="Nome completo"
                />
              </div>

              <div className="form-group">
                <label htmlFor="emergencyPhone">Telefone de Emergência</label>
                <input
                  type="tel"
                  id="emergencyPhone"
                  name="emergencyPhone"
                  value={formData.emergencyPhone}
                  onChange={handleChange}
                  placeholder="912345678"
                />
              </div>
            </div>
          </div>

          {/* Sobre Mim */}
          <div className="form-section">
            <h2 className="section-title"> Sobre Mim</h2>
            
            <div className="form-group">
              <label htmlFor="bio">Biografia / Notas</label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows="4"
                placeholder="Conte-nos um pouco sobre si, os seus objetivos, hobbies, etc."
                maxLength="500"
              />
              <small className="char-count">
                {formData.bio.length} / 500 caracteres
              </small>
            </div>
          </div>

          {/* Botões de Ação */}
          <div className="form-actions">
            <button
              type="button"
              onClick={handleCancel}
              className="btn btn-cancel"
              disabled={saving}
            >
              Cancelar
            </button>
            
            <button
              type="submit"
              className="btn btn-save"
              disabled={saving}
            >
              {saving ? ' A guardar...' : ' Guardar Alterações'}
            </button>
          </div>
        </form>
      </div>
    </ClientLayout>
  );
}