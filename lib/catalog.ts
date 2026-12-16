// The twelve services: line, icon, address and card text per language, in the order the cards show them.
// Each service page's full content lives in lib/services.ts under the same key.
import type { IconName } from './icons';

type L = { en: string; es: string };
type Entry = { line: 'tokenization' | 'infrastructure'; icon: IconName; slug: L; title: L; summary: L };

export const catalog = {
  'real-estate': {
    line: 'tokenization', icon: 'real-estate',
    slug: { en: 'real-estate-tokenization', es: 'tokenizacion-inmobiliaria' },
    title: { en: 'Real estate tokenization', es: 'Tokenización inmobiliaria' },
    summary: {
      en: 'Equity or debt of a property vehicle, with automated income distribution.',
      es: 'Participaciones o deuda de un vehículo inmobiliario, con reparto de rentas automatizado.',
    },
  },
  equity: {
    line: 'tokenization', icon: 'equity',
    slug: { en: 'equity-and-cap-table', es: 'equity-y-cap-table' },
    title: { en: 'Equity and cap table', es: 'Equity y cap table' },
    summary: {
      en: 'Digital shares with an always-current cap table and controlled transfers.',
      es: 'Acciones digitales con cap table siempre al día y transmisiones controladas.',
    },
  },
  funds: {
    line: 'tokenization', icon: 'funds',
    slug: { en: 'fund-tokenization', es: 'tokenizacion-de-fondos' },
    title: { en: 'Fund tokenization', es: 'Tokenización de fondos' },
    summary: {
      en: 'Fund units on an on-chain register, to cut the cost of distribution and investor servicing.',
      es: 'Participaciones de fondos en registro on-chain para abaratar la distribución y la operativa de partícipes.',
    },
  },
  stablecoins: {
    line: 'tokenization', icon: 'stablecoins',
    slug: { en: 'stablecoins-and-e-money-tokens', es: 'stablecoins-y-dinero-electronico' },
    title: { en: 'Stablecoins and e-money tokens', es: 'Stablecoins y dinero electrónico' },
    summary: {
      en: 'Technical and MiCA compliance design for EMT and ART issuers, alongside the licensed partner.',
      es: 'Diseño técnico y de cumplimiento MiCA para emisores de EMT y ART, junto al socio licenciado.',
    },
  },
  debt: {
    line: 'tokenization', icon: 'debt',
    slug: { en: 'debt-and-bonds', es: 'deuda-y-bonos' },
    title: { en: 'Debt and bonds', es: 'Deuda y bonos' },
    summary: {
      en: 'Debt issuances with programmed coupons and a register that meets the rules.',
      es: 'Emisiones de deuda con cupones programados y registro conforme a la norma.',
    },
  },
  structuring: {
    line: 'tokenization', icon: 'structuring',
    slug: { en: 'structuring-and-smart-contracts', es: 'estructuracion-y-smart-contracts' },
    title: { en: 'Structuring and smart contracts', es: 'Estructuración y smart contracts' },
    summary: {
      en: 'The regulatory route turned into token rules: ERC-3643, identity and audit.',
      es: 'La ruta regulatoria traducida a reglas en el token: ERC-3643, identidad y auditoría.',
    },
  },
  nodes: {
    line: 'infrastructure', icon: 'nodes',
    slug: { en: 'nodes-and-rpc', es: 'nodos-y-rpc' },
    title: { en: 'Dedicated nodes and RPC', es: 'Nodos y RPC dedicados' },
    summary: {
      en: 'Owned or managed nodes with a written SLA, with no reliance on shared endpoints.',
      es: 'Nodos propios o gestionados con SLA escrito, sin depender de endpoints compartidos.',
    },
  },
  rollups: {
    line: 'infrastructure', icon: 'rollups',
    slug: { en: 'appchains-and-rollups', es: 'appchains-y-rollups' },
    title: { en: 'Appchains and rollups', es: 'Appchains y rollups' },
    summary: {
      en: 'We choose and deploy the stack based on settlement, cost and sovereignty.',
      es: 'Elegimos y desplegamos el stack según liquidación, coste y soberanía.',
    },
  },
  validators: {
    line: 'infrastructure', icon: 'validators',
    slug: { en: 'validators-and-staking', es: 'validadores-y-staking' },
    title: { en: 'Validators and non-custodial staking', es: 'Validadores y staking no custodio' },
    summary: {
      en: 'We run the validators; withdrawal keys never leave your custody.',
      es: 'Operamos los validadores; las claves de retirada nunca salen de tu custodia.',
    },
  },
  custody: {
    line: 'infrastructure', icon: 'custody',
    slug: { en: 'custody-wallets-and-mpc', es: 'custodia-wallets-y-mpc' },
    title: { en: 'Custody, wallets and MPC', es: 'Custodia, wallets y MPC' },
    summary: {
      en: 'We integrate custody and signing policies for the issuer and its investors.',
      es: 'Integramos custodia y políticas de firma para el emisor y sus inversores.',
    },
  },
  private: {
    line: 'infrastructure', icon: 'private',
    slug: { en: 'private-and-consortium-networks', es: 'redes-privadas-y-consorcio' },
    title: { en: 'Private and consortium networks', es: 'Redes privadas y de consorcio' },
    summary: {
      en: 'Permissioned Besu networks with governance, privacy and operations from day one.',
      es: 'Redes permisionadas sobre Besu con gobierno, privacidad y operación desde el primer día.',
    },
  },
  sre: {
    line: 'infrastructure', icon: 'sre',
    slug: { en: 'operations-and-sre', es: 'operacion-y-sre' },
    title: { en: 'Operations and 24x7 SRE', es: 'Operación y SRE 24x7' },
    summary: {
      en: 'Alerting, runbooks, hard forks and on-call cover with signed response times.',
      es: 'Alertas, runbooks, hard forks y guardia con tiempos de respuesta firmados.',
    },
  },
} satisfies Record<string, Entry>;

export type ServiceKey = keyof typeof catalog;
export const serviceKeys = Object.keys(catalog) as ServiceKey[];
export const byLine = (line: Entry['line']) => serviceKeys.filter((k) => catalog[k].line === line);
/** Look up a service by its slug in one language (for the [slug] routes). */
export const bySlug = (l: 'en' | 'es', line: Entry['line'], slug: string) =>
  serviceKeys.find((k) => catalog[k].line === line && catalog[k].slug[l] === slug);
