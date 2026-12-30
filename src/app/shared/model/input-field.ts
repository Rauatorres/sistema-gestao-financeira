export interface InputField {
  nome: string;
  type: 'text' | 'password';
  titulo: string;
  validator: () => boolean;
  errorMessage: string;
  placeholder: string;
  icon?: string;
}
