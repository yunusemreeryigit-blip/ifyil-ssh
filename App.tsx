import React, { useState } from 'react';
import './App.css';

type Request = {
  id: number;
  customer: string;
  city: string;
  product: string;
  status: string;
  service: string;
  serial: string;
};

export default function App() {
  const [panel, setPanel] = useState('customer');
  const [requests, setRequests] = useState<Request[]>([
    {
      id: 1001,
      customer: 'Ahmet Yılmaz',
      city: 'Samsun / Atakum',
      product: 'IFYIL Kamp Sobası',
      status: 'Servis bekliyor',
      service: 'Atanmadı',
      serial: '',
    },
  ]);

  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [product, setProduct] = useState('Pelet Sobası');
  const [serial, setSerial] = useState('');

  const addRequest = () => {
    if (!name.trim() || !city.trim()) {
      alert('İsim ve şehir bilgilerini giriniz.');
      return;
    }

    setRequests([
      ...requests,
      {
        id: 1001 + requests.length,
        customer: name,
        city,
        product,
        status: 'Yeni talep',
        service: 'Atanmadı',
        serial: '',
      },
    ]);

    setName('');
    setCity('');
    alert('Servis talebiniz oluşturuldu.');
  };

  const assignService = (id: number) => {
    setRequests((old) =>
      old.map((r) =>
        r.id === id
          ? {
              ...r,
              service: 'Samsun Yetkili Servisi',
              status: 'Servise atandı',
            }
          : r
      )
    );
  };

  const completeService = (id: number) => {
    setRequests((old) =>
      old.map((r) =>
        r.id === id ? { ...r, status: 'Kurulum tamamlandı', serial } : r
      )
    );
    setSerial('');
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          IFYIL <span>SSH</span>
        </div>
        <div>Satış Sonrası Hizmetler</div>
      </header>

      <nav className="nav">
        {[
          ['customer', 'Müşteri'],
          ['center', 'Merkez Yönetimi'],
          ['service', 'Servis Paneli'],
        ].map(([key, label]) => (
          <button
            key={key}
            className={panel === key ? 'active' : ''}
            onClick={() => setPanel(key)}
          >
            {label}
          </button>
        ))}
      </nav>

      <main className="main">
        <h1>
          {panel === 'customer' && 'Servis Talebi Oluştur'}
          {panel === 'center' && 'Merkez Yönetim Paneli'}
          {panel === 'service' && 'Yetkili Servis Paneli'}
        </h1>

        {panel === 'customer' && (
          <section className="card">
            <h2>Yeni servis başvurusu</h2>
            <label>Ad Soyad</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Adınız ve soyadınız"
            />

            <label>İl / İlçe</label>
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Örn. Samsun / Atakum"
            />

            <label>Soba modeli</label>
            <select
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            >
              <option>Pelet Sobası</option>
              <option>Odun Sobası</option>
              <option>Pelet Şömine</option>
              <option>Diğer</option>
            </select>

            <button className="primary" onClick={addRequest}>
              Servis Talebi Oluştur
            </button>

            <h2>Servis taleplerim</h2>
            {requests.map((r) => (
              <div className="request" key={r.id}>
                <b>Talep #{r.id}</b>
                <p>{r.product}</p>
                <p>{r.status}</p>
                <small>Servis: {r.service}</small>
              </div>
            ))}
          </section>
        )}

        {panel === 'center' && (
          <section className="card">
            <h2>Gelen servis talepleri</h2>
            <div className="stats">
              <div>
                Toplam talep <b>{requests.length}</b>
              </div>
              <div>
                Bekleyen{' '}
                <b>
                  {
                    requests.filter((r) => r.status !== 'Kurulum tamamlandı')
                      .length
                  }
                </b>
              </div>
            </div>
            {requests.map((r) => (
              <div className="request" key={r.id}>
                <b>
                  #{r.id} - {r.customer}
                </b>
                <p>{r.city}</p>
                <p>{r.product}</p>
                <p>Durum: {r.status}</p>
                <p>Servis: {r.service}</p>
                {r.status === 'Yeni talep' && (
                  <button
                    className="primary"
                    onClick={() => assignService(r.id)}
                  >
                    Servis Ata
                  </button>
                )}
              </div>
            ))}
          </section>
        )}

        {panel === 'service' && (
          <section className="card">
            <h2>Servis işlemleri</h2>
            {requests.map((r) => (
              <div className="request" key={r.id}>
                <b>
                  #{r.id} - {r.customer}
                </b>
                <p>{r.city}</p>
                <p>{r.product}</p>
                <p>Durum: {r.status}</p>
                {r.status === 'Servise atandı' && (
                  <>
                    <label>Soba seri numarası</label>
                    <input
                      value={serial}
                      onChange={(e) => setSerial(e.target.value)}
                      placeholder="Seri numarası"
                    />
                    <button
                      className="primary"
                      onClick={() => completeService(r.id)}
                    >
                      Kurulumu Tamamla
                    </button>
                  </>
                )}
              </div>
            ))}
          </section>
        )}
      </main>

      <footer>IFYIL SSH © 2026 | Satış Sonrası Hizmetler</footer>
    </div>
  );
}
