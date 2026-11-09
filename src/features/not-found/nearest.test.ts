import { distance, nearest } from './nearest';

const KNOWN = ['/', '/sample', '/provenance', '/access', '/checkout', '/refund', '/editions/frankenstein'];

describe('endereço mais próximo do 404', () => {
  it('mede a distância de edição', () => {
    expect(distance('frankenstien', 'frankenstein')).toBe(2);
    expect(distance('', 'abc')).toBe(3);
  });

  it('sugere o endereço com erro de digitação', () => {
    expect(nearest('/editions/frankenstien', KNOWN)).toBe('/editions/frankenstein');
    expect(nearest('/provenence', KNOWN)).toBe('/provenance');
    expect(nearest('/Sampel/', KNOWN)).toBe('/sample');
  });

  it('não inventa sugestão para endereço sem parecido', () => {
    expect(nearest('/wp-admin/login.php', KNOWN)).toBeNull();
    expect(nearest('/xyz', KNOWN)).toBeNull();
  });
});
