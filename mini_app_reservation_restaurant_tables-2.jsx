import React, { useState } from 'react';

export default function ReservationRestaurantApp() {
  const tables = [
    { numero: '1', capacite: 2, type: '2 places' },
    { numero: '2', capacite: 2, type: '2 places' },
    { numero: '3', capacite: 4, type: '4 places' },
    { numero: '4', capacite: 2, type: '2 places' },
    { numero: '5', capacite: 2, type: '2 places' },
    { numero: '101', capacite: 2, type: '2 places' },
    { numero: '102', capacite: 2, type: '2 places' },
    { numero: '103', capacite: 2, type: 'Modulable' },
    { numero: '104', capacite: 2, type: 'Modulable' },
    { numero: '105', capacite: 4, type: '4 places' },
    { numero: '106', capacite: 8, type: 'Grande table' },
    { numero: '107', capacite: 2, type: 'Modulable' },
    { numero: '108', capacite: 2, type: 'Modulable' },
    { numero: '201', capacite: 2, type: '2 places' },
    { numero: '202', capacite: 4, type: '4 places' },
    { numero: '203', capacite: 2, type: '2 places' },
    { numero: '204', capacite: 4, type: '4 places' },
    { numero: '205', capacite: 2, type: '2 places' },
    { numero: '206', capacite: 4, type: '4 places' },
    { numero: '301', capacite: 4, type: '4 places' },
    { numero: '302', capacite: 4, type: '4 places' },
    { numero: '303', capacite: 4, type: '4 places' },
    { numero: '304', capacite: 4, type: '4 places' },
    { numero: '401', capacite: 2, type: '2 places' },
    { numero: '402', capacite: 2, type: 'Modulable' },
    { numero: '403', capacite: 2, type: 'Modulable' },
    { numero: '404', capacite: 8, type: 'Grande table' },
    { numero: '405', capacite: 8, type: 'Grande table' },
    { numero: '406', capacite: 4, type: 'Complément groupes' },
    { numero: '407', capacite: 4, type: '4 places' },
    { numero: '408', capacite: 2, type: 'Complément groupes' },
    { numero: '409', capacite: 2, type: 'Complément groupes' }
  ];

  const servicesMidi = {
    premier: ['11:30', '12:00', '12:30'],
    second: ['13:00', '13:30', '14:00']
  };

  const horairesSoir = ['19:00', '19:30', '20:00', '20:30', '21:00'];

  const tousHoraires = [
    ...servicesMidi.premier,
    ...servicesMidi.second,
    ...horairesSoir
  ];

  const [reservations, setReservations] = useState([]);

  const [form, setForm] = useState({
    nom: '',
    telephone: '',
    categorie: '',
    personnes: '',
    table: '1',
    date: new Date().toISOString().split('T')[0],
    heure: '11:30'
  });

  const changerForm = (champ, valeur) => {
    setForm((prev) => ({ ...prev, [champ]: valeur }));
  };

  const reservationPour = (table, heure) => {
    return reservations.find(
      (r) =>
        r.table === table &&
        r.heure === heure &&
        r.date === form.date
    );
  };

  const ajouterReservation = () => {
    if (!form.nom || !form.telephone || !form.personnes) {
      alert('Merci de remplir tous les champs');
      return;
    }

    const tableSelectionnee = tables.find((t) => t.numero === form.table);

    if (!tableSelectionnee) {
      alert('Table introuvable');
      return;
    }

    if (Number(form.personnes) > tableSelectionnee.capacite) {
      alert(`Maximum ${tableSelectionnee.capacite} personnes pour cette table`);
      return;
    }

    const existe = reservations.find((r) => {
      if (r.date !== form.date || r.table !== form.table) return false;

      const estSoir = horairesSoir.includes(form.heure);

      if (estSoir) {
        return horairesSoir.includes(r.heure);
      }

      const premierMidi = servicesMidi.premier.includes(form.heure);
      const secondMidi = servicesMidi.second.includes(form.heure);

      if (premierMidi) return servicesMidi.premier.includes(r.heure);
      if (secondMidi) return servicesMidi.second.includes(r.heure);

      return false;
    });

    if (existe) {
      alert('Cette table est déjà réservée sur ce service');
      return;
    }

    setReservations((prev) => [
      ...prev,
      { ...form, id: Date.now() }
    ]);

    setForm((prev) => ({
      ...prev,
      nom: '',
      telephone: '',
      personnes: ''
    }));
  };

  const supprimerReservation = (id) => {
    setReservations((prev) => prev.filter((r) => r.id !== id));
  };

  const renderSection = (titre, couleur, horaires) => (
    <>
      <tr>
        <td colSpan={tables.length + 1} className={`p-3 text-center font-bold text-lg ${couleur}`}>
          {titre}
        </td>
      </tr>

      {horaires.map((heure) => (
        <tr key={heure}>
          <td className="border p-2 font-semibold sticky left-0 bg-white z-10">
            {heure}
          </td>

          {tables.map((table) => {
            const resa = reservationPour(table.numero, heure);

            return (
              <td key={`${table.numero}-${heure}`} className="border p-2 h-24 align-top">
                {resa ? (
                  <div className="bg-red-100 rounded-2xl p-2 text-xs space-y-1">
                    <div className="font-bold">{resa.nom}</div>

                    {resa.categorie ? (
                      <div className="inline-block bg-black text-white px-2 py-1 rounded-full">
                        {resa.categorie}
                      </div>
                    ) : null}

                    <div>{resa.personnes} pers.</div>
                    <div>{resa.telephone}</div>

                    <button
                      onClick={() => supprimerReservation(resa.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded-xl text-xs"
                    >
                      Supprimer
                    </button>
                  </div>
                ) : (
                  <div className="text-green-600 text-center mt-6 text-sm">
                    Libre
                  </div>
                )}
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="bg-white rounded-3xl shadow-xl p-6">
          <h1 className="text-3xl font-bold mb-2">Gestion des réservations</h1>
          <p className="text-gray-600 mb-4">Midi et soir avec services séparés</p>

          <div className="grid md:grid-cols-3 gap-4">
            <input className="border rounded-2xl p-3" placeholder="Nom" value={form.nom} onChange={(e) => changerForm('nom', e.target.value)} />
            <input className="border rounded-2xl p-3" placeholder="Téléphone" value={form.telephone} onChange={(e) => changerForm('telephone', e.target.value)} />
            <input className="border rounded-2xl p-3" placeholder="Catégorie (libre)" value={form.categorie} onChange={(e) => changerForm('categorie', e.target.value)} />
            <input type="number" className="border rounded-2xl p-3" placeholder="Personnes" value={form.personnes} onChange={(e) => changerForm('personnes', e.target.value)} />
            <input type="date" className="border rounded-2xl p-3" value={form.date} onChange={(e) => changerForm('date', e.target.value)} />
            <select className="border rounded-2xl p-3" value={form.heure} onChange={(e) => changerForm('heure', e.target.value)}>
              {tousHoraires.map((h) => <option key={h}>{h}</option>)}
            </select>
            <select className="border rounded-2xl p-3" value={form.table} onChange={(e) => changerForm('table', e.target.value)}>
              {tables.map((t) => (
                <option key={t.numero} value={t.numero}>
                  Table {t.numero} • {t.capacite} places • {t.type}
                </option>
              ))}
            </select>
          </div>

          <button onClick={ajouterReservation} className="mt-4 bg-black text-white px-6 py-3 rounded-2xl">
            Ajouter
          </button>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 overflow-auto">
          <h2 className="text-2xl font-bold mb-4">Planning</h2>

          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="border p-2 sticky left-0 bg-white z-20">Horaire</th>
                {tables.map((t) => (
                  <th key={t.numero} className="border p-2 bg-gray-100">Table {t.numero}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {renderSection('MIDI 1', 'bg-amber-100', servicesMidi.premier)}
              {renderSection('MIDI 2', 'bg-blue-100', servicesMidi.second)}
              {renderSection('SOIR', 'bg-gray-900 text-white', horairesSoir)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
