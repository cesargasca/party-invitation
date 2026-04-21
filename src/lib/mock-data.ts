export const mockEventConfig = {
  eventName: "Sofi's Birthday Party",
  subtitle: "Un cumple rosa pastel lleno de magia y unicornios",
  eventDate: "2026-07-18T17:00:00-06:00",
  rsvpDeadlineAt: "2026-07-18T00:00:00-06:00",
  locationName: "Salon Arcoiris",
  locationAddress: "Calle Principal 123, Ciudad de Mexico",
  mapsUrl: "https://maps.google.com/?q=Salon+Arcoiris+Ciudad+de+Mexico",
  ctaLabel: "Confirmar asistencia",
  primaryColor: "#ba1524",
  secondaryColor: "#ffeef4",
  accentColor: "#d1465a",
  heroImageUrl:
    "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=900&q=80",
};

export const mockFamilies = [
  {
    id: "family-1",
    familyName: "Familia Garcia",
    contactName: "Ana Garcia",
    maxAdults: 2,
    maxChildren: 2,
    rsvpStatus: "pending",
    invitationStatus: "created",
    adultsCount: 0,
    childrenCount: 0,
  },
  {
    id: "family-2",
    familyName: "Familia Lopez",
    contactName: "Mario Lopez",
    maxAdults: 2,
    maxChildren: 1,
    rsvpStatus: "confirmed",
    invitationStatus: "viewed",
    adultsCount: 2,
    childrenCount: 1,
  },
];
