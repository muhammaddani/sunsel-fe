import React from 'react';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';

const Pemerintahan = () => {
  const { data: staff, loading, error } = useFetch('/staff');

  if (loading) return <Spinner />;
  if (error) return <p className="text-center text-red-500">Gagal memuat data.</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Struktur Pemerintahan</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {staff?.map(person => (
          <div key={person.id} className="bg-white p-4 rounded-lg shadow-md text-center">
            <img 
              src={person.photo ? `${import.meta.env.VITE_API_BASE_URL.replace('/api', '')}/storage/${person.photo}` : 'https://placehold.co/200x200/e2e8f0/e2e8f0'} 
              alt={person.name} 
              className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold">{person.name}</h3>
            <p className="text-gray-600">{person.position}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pemerintahan;