import Sidebar from '../Sidebar/Sidebar.jsx';
import { Outlet } from 'react-router-dom';
import './style/Technicien.css';

export default function Technicien() {
    return (
        <div className="technicien-layout">

            <aside className="technicien-sidebar">
                <Sidebar />
            </aside>

            <main className="technicien-content">
                <Outlet  />
            </main>

        </div>
    );
}