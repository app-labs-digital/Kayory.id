import { ArrowUp, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Brand from '@/components/ui/Brand';
import KeychainSymbol from '@/components/ui/KeychainSymbol';
import {
  site,
  storeMapEmbed,
  storeMapsLink,
} from '@/data/site';

export default function Footer() {
  const map = storeMapEmbed();
  const directions = storeMapsLink();
  const address = site.address.startsWith('[') ? null : site.address;
  const hasStoreDetails = Boolean(address || map || directions || site.storePhoto);

  return (
    <footer className="footer section-pad">
      <div className="footer-top">
        <div className="footer-intro">
          <p className="eyebrow">IDE PERSONAL. PILIHAN TANPA SATU BENTUK.</p>
          <h2>Detail kecil yang terasa seperti kamu.</h2>
          <p className="footer-description">
            Dari keychain dan patch sampai coaster, magnet, label rubber,
            dan pin. Pilih bentuk yang tepat untuk hadiah, komunitas, atau brand kamu.
          </p>
          <a href="#products" className="text-link footer-explore">
            Jelajahi koleksi <ArrowUpRight size={17} />
          </a>
        </div>

        <a href="#home" className="text-link">
          Kembali ke atas
          <ArrowUp size={17} />
        </a>
      </div>

      {hasStoreDetails && <section
        className="footer-store"
        id="store-location"
        aria-labelledby="store-heading"
      >
        <div className="footer-store-heading">
          <div>
            <p className="eyebrow">OUR LITTLE CORNER</p>
            <h2 id="store-heading">Toko Kayory.id</h2>
          </div>

          {directions && (
            <a
              className="text-link"
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
            >
              Buka Google Maps
              <ArrowUpRight size={17} />
            </a>
          )}
        </div>

        <div className="footer-store-grid">
          <figure className="footer-store-photo">
            {site.storePhoto ? (
              <Image
                src={site.storePhoto}
                alt={site.storePhotoAlt}
                width={960}
                height={1280}
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            ) : (
              <div className="store-photo-pending">
                <span>
                  Kayory<span>.id</span>
                </span>
                <p>Foto toko akan ditambahkan.</p>
              </div>
            )}

            <figcaption>
              {address || 'Alamat toko akan ditambahkan.'}
            </figcaption>
          </figure>

          <div className="footer-store-map">
            {map ? (
              <iframe
                title="Lokasi toko Kayory.id di Google Maps"
                src={map}
                width="600"
                height="400"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="store-map-pending">
                <KeychainSymbol kind="location" />

                <h3>Lokasi toko</h3>

                <p>
                  Peta akan ditampilkan setelah lokasi
                  <br />
                  toko dikonfirmasi.
                </p>

                {directions && (
                  <a
                    href={directions}
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Buka Google Maps
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </section>}

      <div className="footer-signature">
        <a
        href="#home"
        className="footer-brand"
        aria-label="Kayory.id — kembali ke beranda"
      >
        <Brand />
        </a>
        <p>Untuk dibawa setiap hari.<br />Untuk cerita yang kamu pilih sendiri.</p>
      </div>

      <div className="footer-bottom">
        <span className="mono">
          © {new Date().getFullYear()} KAYORY.ID
        </span>

        <nav aria-label="Navigasi footer">
          {[
            ['Produk', 'products'], ['Tentang', 'about'],
            ['Proses', 'process'], ['Galeri', 'gallery'], ['Kontak', 'contact'],
          ].map(
            ([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
                <ArrowUpRight size={12} />
              </a>
            ),
          )}
        </nav>

        <span className="mono">HAL KECIL. CERITA MILIKMU.</span>
      </div>
    </footer>
  );
}
