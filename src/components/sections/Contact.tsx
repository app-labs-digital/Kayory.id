import { ArrowUpRight, MapPin } from 'lucide-react';
import KeychainSymbol from '@/components/ui/KeychainSymbol';
import WhatsAppLink from '@/components/ui/WhatsAppLink';
import { site, socialUrl, storeMapsLink } from '@/data/site';

export default function Contact() {
  const mapsLink = storeMapsLink();

  return (
    <section
      id="contact"
      className="contact-section section-pad"
    >
      <div className="section-top" data-reveal>
        <p className="eyebrow">
          <span className="tiny-cross">+</span>
          SOMETHING ON YOUR MIND?
        </p>

        <span className="mono">
          LET’S MAKE IT A LITTLE MORE PERSONAL.
        </span>
      </div>

      <div className="contact-main" data-reveal>
        <h2>
          Big ideas.
          <br />
          Small objects.
          <KeychainSymbol
            kind="location"
            className="contact-symbol"
          />
        </h2>

        <div>
          <p>
            A custom design, a matching pair,
            <br />
            or just a little question.
            <br />
            We’d love to hear it.
          </p>

          <WhatsAppLink className="button-light">
            Let’s talk on WhatsApp
          </WhatsAppLink>
        </div>
      </div>

      <div className="contact-details" data-reveal>
        <div>
          <p className="eyebrow">
            FIND OUR LITTLE CORNER
          </p>

          <p>
            <MapPin size={16} />
            {site.address.startsWith('[')
              ? 'Location details coming soon'
              : site.address}
          </p>

          {mapsLink && (
            <a
              className="text-link"
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>

        <div>
          <p className="eyebrow">
            MORE LITTLE THINGS
          </p>

          {(['instagram', 'tiktok'] as const).map(
            (platform) => {
              const url = socialUrl(platform);
              const label =
                platform === 'instagram'
                  ? 'Instagram'
                  : 'TikTok';

              return url ? (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                  <ArrowUpRight size={17} />
                </a>
              ) : (
                <span
                  className="social-pending"
                  key={platform}
                >
                  {label}
                  <span className="mono">COMING SOON</span>
                </span>
              );
            },
          )}
        </div>

        <div>
          <p className="eyebrow">MADE PERSONAL</p>

          <p>
            Bring a little idea.
            <br />
            Let’s see what it can become.
          </p>

          <span className="mono">
            KAYORY.ID / ORIGINAL OBJECTS
          </span>
        </div>
      </div>
    </section>
  );
}
