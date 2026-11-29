/* =========================================
   HORIZONTE VIAJES - SEMANA 6
   COMPATIBILIDAD ENTRE VITE Y JEST
   ========================================= */

module.exports = function ({ types: t }) {
  return {
    name: 'horizonte-vite-env-transform',

    visitor: {
      MemberExpression(path) {
        const nodo = path.node;

        if (
          !t.isIdentifier(nodo.property, {
            name: 'BASE_URL',
          })
        ) {
          return;
        }

        const entorno = nodo.object;

        if (
          !t.isMemberExpression(entorno) ||
          !t.isIdentifier(entorno.property, {
            name: 'env',
          })
        ) {
          return;
        }

        const meta = entorno.object;

        if (
          t.isMetaProperty(meta) &&
          meta.meta.name === 'import' &&
          meta.property.name === 'meta'
        ) {
          path.replaceWith(
            t.stringLiteral(
              '/DUOC-DFII003/semana-06/'
            )
          );
        }
      },
    },
  };
};
