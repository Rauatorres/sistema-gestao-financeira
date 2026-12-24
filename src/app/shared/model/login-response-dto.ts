export interface LoginResponseDTO {
  usuario: {
    id: number;
    nome: string;
  };
  accessToken: string;
  tokenType: string;
}
