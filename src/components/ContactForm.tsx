"use client";

import { useState } from "react";
import AnimatedSection from "./ui/AnimatedSection";
import SectionWrapper from "./ui/SectionWrapper";
import Button from "./ui/Button";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError(false);

    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch("https://formsubmit.co/ajax/contact@unytrade.fr", {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: formData,
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <SectionWrapper id="devis" className="bg-[rgba(13,62,126,0.04)]">
      <AnimatedSection>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-[48px] font-semibold leading-tight tracking-[-1.5px] text-heading mb-4">
              Demandez votre accès distributeur
            </h2>
            <p className="text-muted text-lg">
              Remplissez le formulaire ci-dessous et notre équipe commerciale
              vous recontactera sous 24h.
            </p>
          </div>

          {submitted ? (
            <div className="glass-card p-10 text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#22C55E"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-heading mb-2">
                Demande envoyée avec succès
              </h3>
              <p className="text-muted">
                Merci pour votre intérêt. Notre équipe commerciale vous
                recontactera dans les plus brefs délais.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="glass-card p-8 md:p-10 space-y-6"
            >
              <input type="hidden" name="_subject" value="Nouvelle demande partenaire — Unytrade" />
              <input type="hidden" name="_captcha" value="false" />

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-[7px] text-sm">
                  Une erreur est survenue. Veuillez réessayer ou nous contacter directement à contact@unytrade.fr
                </div>
              )}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-heading mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    name="nom"
                    required
                    placeholder="Jean Dupont"
                    className="w-full px-4 py-3 rounded-[7px] border border-gray-200 bg-white text-body placeholder:text-light focus:outline-none focus:ring-2 focus:ring-primary-blue/30 focus:border-primary-blue transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-heading mb-2">
                    Société *
                  </label>
                  <input
                    type="text"
                    name="societe"
                    required
                    placeholder="Nom de votre entreprise"
                    className="w-full px-4 py-3 rounded-[7px] border border-gray-200 bg-white text-body placeholder:text-light focus:outline-none focus:ring-2 focus:ring-primary-blue/30 focus:border-primary-blue transition-all"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-heading mb-2">
                    Email professionnel *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="contact@votresociete.fr"
                    className="w-full px-4 py-3 rounded-[7px] border border-gray-200 bg-white text-body placeholder:text-light focus:outline-none focus:ring-2 focus:ring-primary-blue/30 focus:border-primary-blue transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-heading mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    name="telephone"
                    required
                    placeholder="+33 6 12 34 56 78"
                    className="w-full px-4 py-3 rounded-[7px] border border-gray-200 bg-white text-body placeholder:text-light focus:outline-none focus:ring-2 focus:ring-primary-blue/30 focus:border-primary-blue transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-2">
                  Type d'activité *
                </label>
                <select
                  name="activite"
                  required
                  className="w-full px-4 py-3 rounded-[7px] border border-gray-200 bg-white text-body focus:outline-none focus:ring-2 focus:ring-primary-blue/30 focus:border-primary-blue transition-all"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Sélectionnez votre activité
                  </option>
                  <option value="parfumerie">Parfumerie indépendante</option>
                  <option value="chaine">Chaîne de magasins</option>
                  <option value="grand-magasin">Grand magasin</option>
                  <option value="ecommerce">E-commerce cosmétique</option>
                  <option value="distributeur">Distributeur régional</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-2">
                  Message (optionnel)
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Décrivez vos besoins, volumes estimés, marques recherchées..."
                  className="w-full px-4 py-3 rounded-[7px] border border-gray-200 bg-white text-body placeholder:text-light focus:outline-none focus:ring-2 focus:ring-primary-blue/30 focus:border-primary-blue transition-all resize-none"
                />
              </div>

              <div className="pt-2">
                <Button
                  variant="dark"
                  type="submit"
                  className="w-full justify-center"
                  disabled={sending}
                >
                  {sending ? "Envoi en cours..." : "Envoyer ma demande"}
                </Button>
              </div>

              <p className="text-xs text-light text-center">
                En soumettant ce formulaire, vous acceptez d'être recontacté par
                notre équipe commerciale. Vos données restent confidentielles.
              </p>
            </form>
          )}
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
