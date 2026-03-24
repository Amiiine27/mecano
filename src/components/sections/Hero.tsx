import Link from "next/link";

export default function Hero() {
  // Récupère le numéro depuis les variables d'env
  const phone = process.env.NEXT_PUBLIC_WHATSAPP;

  return (
    // min-h-screen = prend toute la hauteur de l'écran
    // flex + items-center + justify-center = centré horizontalement et verticalement
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      

      {/* Titre principal — font-black = 900, uppercase, leading-none = pas d'interlignes */}
      <h1 className="text-5xl md:text-7xl font-black uppercase leading-none mb-6">
        Votre voiture<br />
        {/* L'accent jaune fluo sur le mot clé */}
        <span className="text-yellow-400">entre de bonnes mains</span>
      </h1>

      {/* Sous-titre discret */}
      <p className="text-lg text-gray-500 max-w-md mb-10">
        Diagnostic, entretien, réparation — devis gratuit sous 24h.
      </p>

      {/* flex-col sur mobile, flex-row sur sm (640px+) */}
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        
        {/* Bouton WhatsApp — wa.me est l'API officielle WhatsApp */}
        <Link
          href={`https://wa.me/${phone}`}
          target="_blank"
          className="bg-yellow-400 text-black font-bold px-8 py-4 uppercase tracking-wide hover:bg-yellow-300 transition-colors"
        >
          Contacter sur WhatsApp
        </Link>

        {/* Numéro cliquable — tel: ouvre le téléphone sur mobile */}
        
        <a
          href={`tel:+${phone}`}
          className="text-xl font-mono font-bold tracking-wider">
        
          +{phone}
        </a>

      </div>
    </section>
  );
}