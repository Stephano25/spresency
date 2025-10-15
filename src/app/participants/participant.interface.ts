export interface Participant {
  _id?: string;
  nom: string;
  prenom: string;
  departement: string;
  parcours: string[];
  matricule?: string;
  initiales?: string;
}
