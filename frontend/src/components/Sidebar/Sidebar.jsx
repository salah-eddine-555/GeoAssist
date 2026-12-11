
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { sidebarLinks } from '../../data/sidebarLinks';
import './style/Sidebar.css';

export default function Sidebar() {
    const { user, logout } = useAuth();

    const links = sidebarLinks[user?.role] || [];

    const handleLogout = async() => {
        await logout();
        navigate('/login', {replace: true})
    }

    
    return (
        <aside className="sidebar">
            <h4>GeoAssist</h4>

            <nav>
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === '/client' || link.path === '/technicien'}
                        className={({ isActive }) =>
                            isActive ? 'sidebar-link active' : 'sidebar-link'
                        }
                    >
                        {link.label}
                    </NavLink>
                ))}
            </nav>

             <div className="sidebar-footer">
                <button
                    type="button"
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    <i className="bi bi-box-arrow-right"></i>
                    <span>Déconnexion</span>
                </button>
            </div>
        </aside>
    );
}
