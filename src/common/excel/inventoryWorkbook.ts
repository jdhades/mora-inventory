import XLSX from 'xlsx-js-style';

// Construye y descarga el workbook de inventario para cuadre de stock.
// Extraído tal cual de ManagerInventory.vue (setTemplate): misma lógica, sin cambios.
export function downloadInventoryWorkbook(
  generalList: any[],
  headerTime: string,
  storeId: unknown
): void {
      const duplicado = generalList.reduce((acumulador, valorActual) => {
        const elementoYaExiste = acumulador.find(
          (elemento: any) => elemento.id === valorActual.id
        );
        if (elementoYaExiste) {
          return acumulador.map((elemento: any) => {
            if (elemento.id === valorActual.id) {
              return {
                ...elemento,
                stockContado:
                  elemento.stockContado !== ''
                    ? parseFloat(elemento.stockContado) +
                      parseFloat(valorActual.stockContado)
                    : 0,
              };
            }

            return elemento;
          });
        }

        return [...acumulador, valorActual];
      }, []);

      const wb = XLSX.utils.book_new();
      //   const ws = XLSX.utils.json_to_sheet([]);
      const border = {
        border: {
          right: {
            style: 'thin',
            color: { rgb: '000000' },
          },
          left: {
            style: 'thin',
            color: { rgb: '000000' },
          },
          top: {
            style: 'thin',
            color: { rgb: '000000' },
          },
          bottom: {
            style: 'thin',
            color: { rgb: '000000' },
          },
        },
      };
      const borderNoTop = {
        border: {
          right: {
            style: 'thin',
            color: { rgb: '000000' },
          },
          left: {
            style: 'thin',
            color: { rgb: '000000' },
          },

          bottom: {
            style: 'thin',
            color: { rgb: '000000' },
          },
        },
      };
      // STEP 2: Create data rows
      const row1 = [
        {
          v: ' Listado de PRODUCTOS del almacen: PRODUCCION - ALAMCEN',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '273948' },
            },
            font: {
              name: 'Calibri',
              sz: 13.5,
              color: { rgb: 'f1f1f1' },
              bold: true,
            },
            alignment: {
              vertical: 'bottom',
              horizontal: 'left',
              wrapText: true,
            },
          },
        },
        '',
        '',
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '273948' },
            },
            alignment: { wrapText: true },
          },
        },
        '',
        '',
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '273948' },
            },
            alignment: { wrapText: true },
          },
        },
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '273948' },
            },
            alignment: { wrapText: true },
          },
        },
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '273948' },
            },
            alignment: { wrapText: true },
          },
        },
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '273948' },
            },
            alignment: { wrapText: true },
          },
        },
      ];
      const row2 = [
        '',
        '',
        '',
        '',
        '',
        '',
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '273948' },
            },
            alignment: { wrapText: true },
          },
        },
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '273948' },
            },
            alignment: { wrapText: true },
          },
        },
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '273948' },
            },
            alignment: { wrapText: true },
          },
        },
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '273948' },
            },
            alignment: { wrapText: true },
          },
        },
      ];
      const row3 = [
        {
          v: '',
          t: 's',
          s: {
            alignment: { wrapText: true },
          },
        },
        '',
        '',
        {
          v: '',
          t: 's',
          s: {
            alignment: { wrapText: true },
          },
        },
        '',
        '',
        '',
        '',
        '',
        '',
      ];
      const row4 = [
        {
          v: 'USO DEL ARCHIVO EXCEL PARA CUADRE DE STOCK',
          t: 's',
          s: {
            font: {
              name: 'Calibri',
              sz: 12,
              color: { rgb: 'FF6600' },
              bold: true,
            },
            alignment: {
              vertical: 'bottom',
              horizontal: 'left',
              wrapText: true,
            },
          },
        },
      ];
      const row5 = [
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: 'FFC7CE' },
            },
            font: {
              name: 'Calibri',
              sz: 12,
              color: { rgb: 'FF6600' },
            },
            alignment: {
              vertical: 'bottom',
              horizontal: 'left',
              wrapText: true,
            },
            ...border,
          },
        },
        {
          v: 'INFORMACIÓN QUE NO DEBES MODIFICAR NUNCA',
          t: 's',
          s: {
            font: {
              name: 'Calibri',
              sz: 10,
              color: { rgb: '000000' },
            },
            alignment: {
              vertical: 'bottom',
              horizontal: 'left',
              wrapText: true,
            },
            ...border,
          },
        },
        {
          v: '',
          t: 's',
          s: {
            font: {
              name: 'Calibri',
              sz: 10,
              color: { rgb: '000000' },
            },
            alignment: {
              vertical: 'bottom',
              horizontal: 'left',
              wrapText: true,
            },
            ...border,
          },
        },
        '',
        '',
        {
          v: 'FECHA DESCARGA PLANTILLA',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '99CCFF' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: '000000' },
            },
            alignment: { vertical: 'bottom', horizontal: 'center' },
            ...border,
          },
        },
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '99CCFF' },
            },
            alignment: { vertical: 'bottom', horizontal: 'left' },
            ...border,
          },
        },
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '99CCFF' },
            },
            alignment: { vertical: 'bottom', horizontal: 'left' },
            ...border,
          },
        },
        {
          v: headerTime,
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '99CCFF' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: '000000' },
            },
            alignment: { vertical: 'bottom', horizontal: 'center' },
            ...border,
          },
        },
        {
          v: '17/06/2022 07:59 PM',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '99CCFF' },
            },

            alignment: { vertical: 'bottom', horizontal: 'center' },
            ...border,
          },
        },
      ];
      const row6 = [
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: 'FFFFCC' },
            },
            font: {
              name: 'Calibri',
              sz: 12,
              color: { rgb: 'FF6600' },
            },
            alignment: {
              vertical: 'bottom',
              horizontal: 'left',
              wrapText: true,
            },
            ...border,
          },
        },
        {
          v: 'INFORMACIÓN DEL PRODUCTO/INSUMO QUE TAMPOCO DEBES MODIFICAR',
          t: 's',
          s: {
            font: {
              name: 'Calibri',
              sz: 10,
              color: { rgb: '000000' },
            },
            alignment: {
              vertical: 'bottom',
              horizontal: 'left',
              wrapText: true,
            },
            ...border,
          },
        },
        {
          v: '',
          t: 's',
          s: {
            font: {
              name: 'Calibri',
              sz: 10,
              color: { rgb: '000000' },
            },
            alignment: {
              vertical: 'bottom',
              horizontal: 'left',
              wrapText: true,
            },
            ...border,
          },
        },
        '',
        {
          v: 'NOTAS',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '99CCFF' },
            },
            font: {
              name: 'Calibri',
              sz: 14,
              color: { rgb: '000000' },
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
            ...border,
          },
        },
        {
          v: 'SOLO SE ACTULIZARÁ EN EL SISTEMA COMO UN CUADRE DE STOCK, AQUELLOS CAMPOS QUE CONTENGAN INFORMACIÓN; SI NO DESEO ACTUALIZAR LOS DATOS, DEBO DEJAR EL CAMPO VACÍO SIN NINGÚN CARÁCTER. ASEGURATE DE ESPECIFICAR Y USAR EL FORMATO DE SEPARACIÓN DECIMAL CORRECTO ANTES DE IMPORTAR ESTE ARCHIVO.',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: 'FFFFFF' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'D20000' },
            },
            alignment: {
              vertical: 'bottom',
              horizontal: 'left',
              wrapText: true,
            },
            ...border,
          },
        },
        '',
        '',
        '',
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: 'FFFFFF' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'D20000' },
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
            ...border,
          },
        },
      ];
      const row7 = [
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: 'CCFFCC' },
            },
            font: {
              name: 'Calibri',
              sz: 12,
              color: { rgb: 'FF6600' },
            },
            alignment: {
              vertical: 'bottom',
              horizontal: 'left',
              wrapText: true,
            },
            ...border,
          },
        },
        {
          v: 'CAMPOS QUE PUEDES INGRESAR O MODIFICA',
          t: 's',
          s: {
            font: {
              name: 'Calibri',
              sz: 10,
              color: { rgb: '000000' },
            },
            alignment: {
              vertical: 'bottom',
              horizontal: 'left',
              wrapText: true,
            },
            ...border,
          },
        },
        {
          v: '',
          t: 's',
          s: {
            font: {
              name: 'Calibri',
              sz: 10,
              color: { rgb: '000000' },
            },
            alignment: {
              vertical: 'bottom',
              horizontal: 'left',
              wrapText: true,
            },
            ...border,
          },
        },
        '',
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '99CCFF' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: '000000' },
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
            ...border,
          },
        },
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: 'FFFFFF' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'D20000' },
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
            ...border,
          },
        },
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: 'FFFFFF' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'D20000' },
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
            ...border,
          },
        },
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: 'FFFFFF' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'D20000' },
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
            ...border,
          },
        },
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: 'FFFFFF' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'D20000' },
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
            ...border,
          },
        },
        {
          v: '',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: 'FFFFFF' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'D20000' },
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
            ...border,
          },
        },
      ];
      //AQUI EL ID DEL ALMACEN
      const row8 = [
        {
          v: 'ID almacén. No alterar',
          t: 's',
          s: {
            font: {
              name: 'Calibri',
              sz: 12,
              color: { rgb: 'FF6600' },
            },
            alignment: {
              vertical: 'bottom',
              horizontal: 'left',
              wrapText: true,
            },
          },
        },
        {
          v: storeId,
          t: 's',
          s: {
            font: {
              name: 'Calibri',
              sz: 12,
              color: { rgb: 'FF6600' },
            },
            alignment: {
              vertical: 'bottom',
              horizontal: 'left',
              wrapText: true,
            },
          },
        },
      ];
      const row9 = [
        '',
        '',
        '',
        '',
        '',
        '',
        {
          v: 'SOLO NÚMEROS',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '4F4F4F' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'ffffff' },
              bold: true,
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
          },
        },
        '',
        '',
        {
          v: 'SOLO NÚMEROS',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '4F4F4F' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'ffffff' },
              bold: true,
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
          },
        },
      ];
      const row10 = [
        {
          v: 'ID',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '4F4F4F' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'ffffff' },
              bold: true,
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
          },
        },
        {
          v: 'Código',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '4F4F4F' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'ffffff' },
              bold: true,
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
          },
        },
        {
          v: 'Producto/Insumo',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '4F4F4F' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'ffffff' },
              bold: true,
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
          },
        },
        {
          v: 'Tipo',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '4F4F4F' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'ffffff' },
              bold: true,
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
          },
        },
        {
          v: 'Unidad Medida',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '4F4F4F' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'ffffff' },
              bold: true,
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
          },
        },
        {
          v: 'Stock hasta el: ' + headerTime,
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '4F4F4F' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'ffffff' },
              bold: true,
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
          },
        },
        {
          v: 'Stock contado',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '4F4F4F' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'ffffff' },
              bold: true,
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
          },
        },
        {
          v: 'Costo hasta el: ' + headerTime,
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '4F4F4F' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'ffffff' },
              bold: true,
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
          },
        },
        {
          v: 'Unidad',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '4F4F4F' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'ffffff' },
              bold: true,
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
          },
        },
        {
          v: 'Costo nuevo',
          t: 's',
          s: {
            fill: {
              fgColor: { rgb: '4F4F4F' },
            },
            font: {
              name: 'Calibri',
              sz: 8,
              color: { rgb: 'ffffff' },
              bold: true,
            },
            alignment: {
              vertical: 'center',
              horizontal: 'center',
              wrapText: true,
            },
          },
        },
      ];
      const heading = [
        row1,
        row2,
        row3,
        row4,
        row5,
        row6,
        row7,
        row8,
        row9,
        row10,
      ];

      duplicado.forEach((x: any) => {
        heading.push([
          {
            v: x.id,
            t: 's',
            s: {
              fill: {
                fgColor: { rgb: 'FFC7CE' },
              },
              font: {
                name: 'Calibri',
                sz: 11,
                color: { rgb: '9C0006' },
              },
              alignment: { vertical: 'bottom', horizontal: 'center' },
              ...border,
            },
          },
          {
            v: x.codigo,
            t: 's',
            s: {
              fill: {
                fgColor: { rgb: 'FFFFCC' },
              },
              font: {
                name: 'Calibri',
                sz: 11,
                color: { rgb: '9C6500' },
              },
              alignment: { vertical: 'bottom', horizontal: 'center' },
              ...border,
            },
          },
          {
            v: x.producto,
            t: 's',
            s: {
              fill: {
                fgColor: { rgb: 'FFFFCC' },
              },
              font: {
                name: 'Calibri',
                sz: 11,
                color: { rgb: '9C6500' },
              },
              alignment: { vertical: 'bottom', horizontal: 'center' },
              ...border,
            },
          },
          {
            v: x.tipo,
            t: 's',
            s: {
              fill: {
                fgColor: { rgb: 'FFFFCC' },
              },
              font: {
                name: 'Calibri',
                sz: 11,
                color: { rgb: '9C6500' },
              },
              alignment: { vertical: 'bottom', horizontal: 'center' },
              ...border,
            },
          },
          {
            v: x.unidadMedida,
            t: 's',
            s: {
              fill: {
                fgColor: { rgb: 'FFFFCC' },
              },
              font: {
                name: 'Calibri',
                sz: 11,
                color: { rgb: '9C6500' },
              },
              alignment: { vertical: 'bottom', horizontal: 'center' },
              ...border,
            },
          },
          {
            v: x.stockActual,
            t: 's',
            s: {
              fill: {
                fgColor: { rgb: 'FFFFCC' },
              },
              font: {
                name: 'Calibri',
                sz: 11,
                color: { rgb: '9C6500' },
              },
              alignment: { vertical: 'bottom', horizontal: 'center' },
              ...border,
            },
          },
          {
            v: x.stockContado,
            t: 's',
            s: {
              fill: {
                fgColor: { rgb: 'CCFFCC' },
              },
              font: {
                name: 'Calibri',
                sz: 11,
                color: { rgb: '006100' },
              },
              alignment: { vertical: 'bottom', horizontal: 'center' },
              ...border,
            },
          },
          {
            v: x.costo,
            t: 's',
            s: {
              fill: {
                fgColor: { rgb: 'FFFFCC' },
              },
              font: {
                name: 'Calibri',
                sz: 11,
                color: { rgb: '9C6500' },
              },
              alignment: { vertical: 'bottom', horizontal: 'center' },
              ...border,
            },
          },
          {
            v: x.unidad,
            t: 's',
            s: {
              fill: {
                fgColor: { rgb: 'FFFFCC' },
              },
              font: {
                name: 'Calibri',
                sz: 11,
                color: { rgb: '9C6500' },
              },
              alignment: { vertical: 'bottom', horizontal: 'center' },
              ...border,
            },
          },
          {
            v: '',
            t: 's',
            s: {
              fill: {
                fgColor: { rgb: 'CCFFCC' },
              },
              font: {
                name: 'Calibri',
                sz: 11,
                color: { rgb: '006100' },
              },
              alignment: { vertical: 'bottom', horizontal: 'center' },
              ...border,
            },
          },
        ]);
        // if (i < generalList.value.length) {
        //   rowStyle[0].v = generalList.value[i].id;
        //   rowStyle[1].v = generalList.value[i].codigo;
        //   rowStyle[2].v = generalList.value[i].producto;
        //   rowStyle[3].v = generalList.value[i].tipo;
        // }
      });

      //  heading.push(rowStyle);

      const merge = { s: { r: 0, c: 0 }, e: { r: 1, c: 2 } };
      const merge1 = { s: { r: 0, c: 3 }, e: { r: 1, c: 5 } };
      const merge2 = { s: { r: 2, c: 0 }, e: { r: 2, c: 2 } };
      const merge3 = { s: { r: 2, c: 3 }, e: { r: 2, c: 5 } };
      const merge4 = { s: { r: 3, c: 0 }, e: { r: 3, c: 1 } };
      const merge5 = { s: { r: 4, c: 1 }, e: { r: 4, c: 2 } };
      const merge6 = { s: { r: 4, c: 5 }, e: { r: 4, c: 6 } };
      const merge7 = { s: { r: 4, c: 8 }, e: { r: 4, c: 9 } };
      const merge8 = { s: { r: 5, c: 1 }, e: { r: 5, c: 2 } };
      const merge9 = { s: { r: 5, c: 4 }, e: { r: 6, c: 4 } };
      const merge10 = { s: { r: 5, c: 5 }, e: { r: 6, c: 9 } };
      const merge11 = { s: { r: 6, c: 1 }, e: { r: 6, c: 2 } };
      const merge12 = { s: { r: 8, c: 0 }, e: { r: 8, c: 5 } };

      // STEP 3: Create Worksheet, add data, set cols widths
      const ws = XLSX.utils.aoa_to_sheet(heading);
      //   ws['!cols'] = [{ width: 20 }, { width: 20 }, { width: 40 },{ width: 20 }, { width: 20 },{ width: 20 }, { width: 20 }, { width: 20 },{ width: 20 }, { width: 20 }];
      //    ws['!rows'] = [{height:23}]
      if (!ws['!merges']) ws['!merges'] = [];
      ws['!merges'].push(merge);
      ws['!merges'].push(merge1);
      ws['!merges'].push(merge2);
      ws['!merges'].push(merge3);
      ws['!merges'].push(merge4);
      ws['!merges'].push(merge5);
      ws['!merges'].push(merge6);
      ws['!merges'].push(merge7);
      ws['!merges'].push(merge8);
      ws['!merges'].push(merge9);
      ws['!merges'].push(merge10);
      ws['!merges'].push(merge11);
      ws['!merges'].push(merge12);
      //    XLSX.utils.sheet_add_aoa(ws1b,{origin: 'A1'});
      //   XLSX.utils.sheet_add_json(ws,rows,{ origin: 'A12', skipHeader: true });
      XLSX.utils.book_append_sheet(wb, ws, 'InsumosYProductosParaCuadre');

      // STEP 4: Write Excel file to browser
      XLSX.writeFile(wb, 'plantilladeinventariorestaurant.xlsx');
}
