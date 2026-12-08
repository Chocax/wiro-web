<div align="center">

<img src="public/favicon.svg" width="76" alt="Wiro" />

# Wiro

### Dinero que sigue instrucciones.

Dile a tu dinero para qué es. Wiro se encarga de que haga exactamente eso.

**[Ver el sitio](https://wiro-web.vercel.app)** · **[Ver el video](https://wiro-web.vercel.app/#video)** · [English](README.md)

<br />

<img src="docs/hero.png" alt="Wiro" width="100%" />

</div>

<br />

## El problema

Millones de personas trabajan en otro país para sostener a su familia. En 2024 los migrantes enviaron cerca de **US$685.000 millones** a países de ingresos bajos y medios, y una transferencia tradicional todavía cuesta en promedio **más del 6 %**. Cuando el dinero llega, quien lo envía ya no tiene voz sobre cómo se usa.

Con nuestra propia plata pasa lo mismo: hacemos un plan y luego la fuerza de voluntad, los pagos olvidados y los intermediarios se atraviesan.

## La idea

**Wiro pone instrucciones dentro del dinero.** Tú decides para qué es cada parte y el dinero cumple esas reglas por su cuenta.

<table>
<tr>
<td width="50%" valign="top">

### Para tu familia, en cualquier país
Envía dinero a casa y di para qué es cada parte. El arriendo va solo al arrendador, el mercado solo a supermercados y el colegio directo a la matrícula. Llega en segundos, en moneda local y por mucho menos que una transferencia tradicional.

</td>
<td width="50%" valign="top">

### Para ti, todos los días
- **Pagos que se hacen solos:** arriendo, servicios y cuotas, el día que toca.
- **Bolsillos con propósito:** dinero que solo se puede usar en lo que definiste.
- **Ahorros que te esperan:** se liberan solo cuando llegas a la meta.
- **Paga cuando llegue:** compras en línea que se pagan solo con la entrega.

</td>
</tr>
</table>

<br />

<img src="docs/how.png" alt="Enviar dinero con reglas" width="100%" />

<br />

## La app

<img src="docs/screens.png" alt="Pantallas de la app Wiro" width="100%" />

Nueve pantallas cuentan toda la historia, en inglés y en español:

| Envíos a la familia | Finanzas personales |
| --- | --- |
| **Poner las reglas** de cada parte del envío | **Inicio** con saldo y bolsillos |
| **Revisar y enviar** por una fracción de la comisión de siempre | **Bolsillos** que solo se gastan en su propósito |
| **Dinero recibido**, ya repartido y listo | **Meta de ahorro** bloqueada hasta cumplirla |
| **La regla en acción**, cuando un pago rompe una regla | **Pago contra entrega**, liberado cuando llega el producto |
| | **Pagos programados** que corren solos |

## La tecnología

Wiro se basa en el **dinero programable**: dinero digital, representado como un token en un registro distribuido, que lleva reglas de software (contratos inteligentes) sobre **cuándo**, **a quién**, **cuánto** y **para qué** se puede gastar. El dinero y sus reglas viajan juntos y no se pueden separar.

Gartner incluyó el dinero programable en su *Hype Cycle for Emerging Technologies* de 2025, en la fase de disparador de innovación, con 5 a 10 años para llegar a la adopción general.

| Capa | Papel |
| --- | --- |
| Apps y personas | Wiro, familias, comercios y agentes de IA |
| Contratos inteligentes | Las reglas: cuándo, a quién, cuánto y para qué |
| Token | Stablecoin, depósito tokenizado o moneda digital de banco central |
| Registro distribuido | Registro compartido de saldos y pagos |

## Para quién es

- **Familias separadas por fronteras:** migrantes que envían dinero a casa, y los padres, abuelos, hijos y estudiantes que lo reciben.
- **Cualquier persona:** quien tenga un celular y quiera organizar pagos y ahorros, sobre todo jóvenes, independientes y familias.
- **Arrendadores y comercios:** supermercados, farmacias, colegios, universidades, tiendas en línea y empresas de servicios que reciben pagos por Wiro y ganan clientes fieles.

## Modelo de negocio

| | |
| --- | --- |
| **Comisión por envío** | Una comisión en cada transferencia internacional, menor que la de las remesadoras tradicionales. |
| **Gratis y Premium** | Gratis para uso personal. Premium agrega más reglas, más bolsillos y pagos programados ilimitados. |
| **Comisión a comercios** | Una comisión pequeña que pagan los comercios aliados por cada compra hecha con Wiro. |
| **Financiación del lanzamiento** | Capital de riesgo y alianzas con bancos y emisores de dinero digital en los corredores de remesas más grandes: Estados Unidos a Latinoamérica, Europa a África y el Golfo a Asia. |

## Hoja de ruta

1. **Piloto:** envíos familiares con reglas entre Estados Unidos y Colombia.
2. **Finanzas personales:** bolsillos, metas de ahorro, pagos programados y pago contra entrega para todos.
3. **Red de aliados:** supermercados, farmacias, colegios y tiendas en línea se suman como comercios.
4. **Nuevos corredores:** Europa a África y el Golfo a Asia.

## Hecho con

![Angular](https://img.shields.io/badge/Angular-22-000000?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-000000?style=flat-square&logo=typescript&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-propio-000000?style=flat-square&logo=css&logoColor=white)
![i18n](https://img.shields.io/badge/i18n-EN%20%7C%20ES-000000?style=flat-square)
![Vercel](https://img.shields.io/badge/Vercel-publicado-000000?style=flat-square&logo=vercel&logoColor=white)

Un sitio bilingüe con siete páginas y mockups interactivos de la app hechos en HTML y CSS: no hay imágenes de la app, cada pantalla es real.

## Autor

**Santiago Pinzón Vásquez**: la idea de Wiro, este sitio, los mockups de la app y el video de la campaña.

Investigación en Tecnología e Ingeniería, Universidad El Bosque, Bogotá, Colombia, 2026.

## Correrlo en tu computador

```bash
git clone https://github.com/Chocax/wiro-web.git
cd wiro-web
npm install
npm start          # http://localhost:4200
```

El sitio cambia entre inglés y español desde la barra superior. El video, el enlace a la carpeta, la meta de la campaña y los nombres del equipo están en [`src/app/config.ts`](src/app/config.ts).

<br />

<div align="center">
<sub>Wiro es un prototipo académico. No es un producto financiero y no recibe dinero.</sub>
</div>
