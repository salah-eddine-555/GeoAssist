import Sidebar from '../Sidebar/Sidebar.jsx';
import './style/Client.css';
import {Outlet } from 'react-router-dom';

export default function Client() {
    return (
        <div className="client-layout">
            <Sidebar />

            <main className="client-content">
                  <Outlet />
            </main>
        </div>
    );
}