// src/components/layouts/PublicLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Header';
import Footer from '../Footer';


const PublicLayout = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Header/>
            <main className="flex-grow">
                <Outlet /> {/* Child pages will be rendered here */}
            </main>
            <Footer />
        </div>
    );
};

export default PublicLayout;