export interface Participant {
  _id?: string;
  nom: string;
  prenom: string;
  matricule?: string;
  initiales?: string;
  departement?: string;
  parcours: string[]; // ✅ bien préciser que c'est un tableau
}
