-- Todos os cupons passam a valer só na primeira cobrança (fim do desconto vitalício), igual no Google e na Apple.
-- Rode SÓ DEPOIS de ativar as ofertas promo-15 e promo-30 nos planos mensal e semestral do Google Play:
-- sem elas, o app mostra o cupom mas cobra o preço cheio.
update public.partners
  set offering_id = null, google_offer_tag = 'promo-30', perk = '30% off na primeira cobrança'
  where code in ('GARRIDO', 'MANSAO', 'NERO');

update public.partners
  set offering_id = null, google_offer_tag = 'promo-15', perk = '15% off na primeira cobrança'
  where code = 'BEMVINDO';

select code, perk, discount_percent, google_offer_tag, offering_id, valid_from, valid_until, active
  from public.partners order by code;
