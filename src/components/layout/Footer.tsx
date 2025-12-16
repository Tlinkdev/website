import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-nav text-nav-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-lg">T</span>
              </div>
              <span className="font-display font-semibold text-xl">T-Link</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              Opérateur télécom B2B spécialisé dans les solutions de communication d'entreprise.
            </p>
            <div className="space-y-2">
              <a href="tel:+33100000000" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone className="h-4 w-4" />
                01 00 00 00 00
              </a>
              <a href="mailto:contact@t-link.fr" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-4 w-4" />
                contact@t-link.fr
              </a>
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                Paris, France
              </p>
            </div>
          </div>

          {/* Offres */}
          <div>
            <h4 className="font-display font-semibold mb-4">Offres</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/offres/telephonie" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Téléphonie
                </Link>
              </li>
              <li>
                <Link to="/offres/internet" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Internet
                </Link>
              </li>
              <li>
                <Link to="/offres/equipements" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Équipements
                </Link>
              </li>
              <li>
                <Link to="/offres/mobile" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Mobile
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-display font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/solutions/fibre" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Fibre
                </Link>
              </li>
              <li>
                <Link to="/solutions/wifi" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  WiFi
                </Link>
              </li>
              <li>
                <Link to="/solutions/studio-musical" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Studio musical
                </Link>
              </li>
              <li>
                <Link to="/solutions/supervision" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Supervision
                </Link>
              </li>
            </ul>
          </div>

          {/* T-Link */}
          <div>
            <h4 className="font-display font-semibold mb-4">T-Link</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/t-link/societe" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  La société
                </Link>
              </li>
              <li>
                <Link to="/t-link/partenaires" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Nos partenaires
                </Link>
              </li>
              <li>
                <Link to="/t-link/engagements" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Engagements et valeurs
                </Link>
              </li>
              <li>
                <Link to="/support" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} T-Link. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <Link to="/mentions-legales" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Mentions légales
            </Link>
            <Link to="/politique-confidentialite" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
