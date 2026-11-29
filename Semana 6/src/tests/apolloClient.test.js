/* =========================================
   HORIZONTE VIAJES - SEMANA 6
   PRUEBAS DE CONFIGURACION APOLLO CLIENT
   ========================================= */

import {
  ApolloClient,
  HttpLink,
  InMemoryCache,
} from '@apollo/client';

import {
  apolloClient,
} from '../services/apolloClient';

/* =========================================
   SIMULACION DE DEPENDENCIAS
   ========================================= */

jest.mock('@apollo/client', () => ({
  ApolloClient: jest.fn(function (config) {
    this.link = config.link;
    this.cache = config.cache;
  }),

  HttpLink: jest.fn(function (config) {
    this.uri = config.uri;
  }),

  InMemoryCache: jest.fn(function () {}),
}));

/* =========================================
   CASOS DE PRUEBA
   ========================================= */

describe('Configuracion del cliente Apollo', () => {

  test('Exporta correctamente el cliente Apollo', () => {
    expect(apolloClient).toBeDefined();
  });

  test('El cliente corresponde a una instancia de ApolloClient', () => {
    expect(apolloClient).toBeInstanceOf(
      ApolloClient
    );
  });

  test('Configura un enlace HTTP para GraphQL', () => {
    expect(apolloClient.link).toBeInstanceOf(
      HttpLink
    );
  });

  test('Utiliza la URL GraphQL correspondiente a Semana 6', () => {
    expect(apolloClient.link.uri).toBe(
      '/DUOC-DFII003/semana-06/graphql'
    );
  });

  test('Configura una memoria cache de Apollo', () => {
    expect(apolloClient.cache).toBeInstanceOf(
      InMemoryCache
    );
  });

});
