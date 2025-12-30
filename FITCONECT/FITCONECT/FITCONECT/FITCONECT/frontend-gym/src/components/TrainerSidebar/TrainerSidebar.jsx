import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './TrainerSidebar.scss';

export default function TrainerSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/users/profile', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) setUser(data.data);
    } catch (err) {
      console.error('Erro ao carregar perfil:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const navItems = [
    {
      path: '/dashboard',
      label: 'Dashboard',
      view: 'dashboard'
    },
    {
      path: '/trainer/exercises',
      label: 'Exercícios'
    },
    {
      path: '/trainer/chat',
      label: 'Chat'
    },
    {
      path: '/trainer/profile',
      label: 'Perfil'
    }
  ];

  // Função para navegar para criar plano (view interna do dashboard)
  const handleCreatePlan = () => {
    navigate('/dashboard');
    // Dispara evento customizado para mudar view no Dashboard
    window.dispatchEvent(new CustomEvent('changeView', { detail: 'create_plan' }));
  };

  // Função para navegar para pedidos (view interna do dashboard)
  const handleRequests = () => {
    navigate('/dashboard');
    // Dispara evento customizado para mudar view no Dashboard
    window.dispatchEvent(new CustomEvent('changeView', { detail: 'requests' }));
  };

  // NOVA FUNÇÃO: Navegar para "Todos os Planos"
  const handleAllPlans = () => {
    navigate('/dashboard');
    // Dispara evento customizado para mudar view no Dashboard
    window.dispatchEvent(new CustomEvent('changeView', { detail: 'all_plans' }));
  };

  // Função para navegar para registro de clientes
  const handleRegisterClient = () => {
    navigate('/dashboard');
    // Dispara evento customizado para mudar view no Dashboard
    window.dispatchEvent(new CustomEvent('changeView', { detail: 'register_client' }));
  };

  return (
    <aside className={`trainer-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <h2>Fitconnect</h2>
        <button className="toggle-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
     
        </button>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.path}
            className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <span className="nav-icon">{item.icon}</span>
            {sidebarOpen && <span className="nav-label">{item.label}</span>}
          </button>
        ))}
        
        {/* Botões para views internas do Dashboard */}
        {isActive('/dashboard') && sidebarOpen && (
          <div className="dashboard-submenu">
            <div className="submenu-title">Gerenciamento de Planos</div>
            
            <button
              className="nav-item"
              onClick={handleCreatePlan}
            >
           
              {sidebarOpen && <span className="nav-label">Criar Plano</span>}
            </button>
            
            <button
              className="nav-item"
              onClick={handleAllPlans}
            >
            
              {sidebarOpen && <span className="nav-label">Todos os Planos</span>}
            </button>
            
            <button
              className="nav-item"
              onClick={handleRequests}
            >

              {sidebarOpen && <span className="nav-label">Pedidos de Clientes</span>}
            </button>

            <div className="submenu-title" style={{ marginTop: '16px' }}>Gerenciamento de Clientes</div>
            
            <button
              className="nav-item"
              onClick={handleRegisterClient}
            >
              {sidebarOpen && <span className="nav-label">➕ Registrar Cliente</span>}
            </button>
          </div>
        )}
        
      </nav>

      <div className="sidebar-footer">
        {user && sidebarOpen && (
          <div className="user-info">
            <div className="user-avatar">
              {user.firstName?.charAt(0)}{user.lastName?.charAt(0)}
            </div>
            <div className="user-details">
              <span className="user-name">{user.firstName} {user.lastName}</span>
              <span className="user-role">Personal Trainer</span>
            </div>
          </div>
        )}
        <button className="logout-btn" onClick={handleLogout}>
          {sidebarOpen && <span className="nav-label">Sair</span>}
        </button>
      </div>
    </aside>
  );
}