import { useState, useEffect } from 'react';

// <t> é um tipo genérico que permite que a função useLocalStorage seja usada com qualquer tipo de valor (string, número, objeto, etc.). O parâmetro key é uma string que representa a chave no localStorage onde o valor será armazenado.
//  O parâmetro initialValue é o valor inicial que será usado caso não haja nenhum valor armazenado no localStorage para a chave especificada.
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
      console.error(`Erro ao ler localStorage [${key}]:`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Erro ao salvar no localStorage [${key}]:`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue] as const;
}