export interface Frase {
  texto: string;
  traduccion: string;
}

export interface Pais {
  nombre: string;
  codigo: string;
  ingles: string;
  idioma: string;
  frases: Frase[];
}

export interface Radio {
  id: string;
  name: string;
  country: string;
  language: string;
  url: string;
  icon: string;
  geo_lat?: string | number | null;
  geo_long?: string | number | null;
}
