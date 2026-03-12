/**
 * Conteúdo e abertura dos modais de informação (Política de Privacidade, Termos, etc.)
 */
var INFO_MODALS = {
  privacy: {
    title: 'Política de Privacidade',
    body: '<p>A Tudo em Linha trata os seus dados pessoais com confiança e em conformidade com a lei.</p>' +
      '<h4>Dados que recolhemos</h4><p>Recolhemos o nome, email e morada quando efetua uma encomenda ou se inscreve na nossa newsletter. Em ambiente demonstrativo, estes dados podem ser armazenados localmente no seu dispositivo (LocalStorage).</p>' +
      '<h4>Utilização</h4><p>Os dados servem para processar encomendas, enviar informações sobre os seus pedidos e, com o seu consentimento, novidades e promoções.</p>' +
      '<h4>Os seus direitos</h4><p>Pode pedir acesso, correção ou eliminação dos seus dados pessoais, contactando-nos através dos canais indicados na secção Contactos.</p>' +
      '<p><em>Última atualização: 2024.</em></p>'
  },
  terms: {
    title: 'Termos de Serviço',
    body: '<p>Ao utilizar o site Tudo em Linha, aceita os seguintes termos.</p>' +
      '<h4>Utilização do site</h4><p>O site destina-se à divulgação e venda de peças de crochet e artigos relacionados. O uso deve ser feito de forma legal e respeitadora.</p>' +
      '<h4>Encomendas e pagamento</h4><p>As encomendas estão sujeitas à disponibilidade de stock. Os preços e condições de pagamento são os indicados no site no momento da compra.</p>' +
      '<h4>Propriedade intelectual</h4><p>Os conteúdos do site (textos, imagens, logótipos) são propriedade da Tudo em Linha e não podem ser reproduzidos sem autorização.</p>' +
      '<p><em>Última atualização: 2024.</em></p>'
  },
  cookies: {
    title: 'Cookies',
    body: '<p>Utilizamos cookies para melhorar a sua experiência no site.</p>' +
      '<h4>O que são cookies</h4><p>Cookies são pequenos ficheiros guardados no seu dispositivo que permitem recordar preferências e melhorar a navegação.</p>' +
      '<h4>Como os usamos</h4><p>No site demonstrativo, pode ser usado armazenamento local (LocalStorage) para o carrinho de compras e sessão de utilizador. Não utilizamos cookies de terceiros para publicidade sem o seu consentimento.</p>' +
      '<h4>Gestão</h4><p>Pode desativar ou apagar cookies nas definições do seu browser. Note que algumas funções do site podem deixar de estar disponíveis.</p>' +
      '<p><em>Última atualização: 2024.</em></p>'
  },
  contactos: {
    title: 'Contactos',
    body: '<p>Se tiver alguma questão sobre os nossos produtos ou encomendas, não hesite em contactar-nos. Teremos todo o gosto em ajudar.</p>' +
      '<h4>Email</h4><p><a href="mailto:hello@tudoemlinha.com">hello@tudoemlinha.com</a></p>' +
      '<h4>Telefone</h4><p><a href="tel:+351912458736">+351 912 458 736</a></p>' +
      '<h4>Horário</h4><p>Segunda a Sexta, 10h00 – 19h00</p>' +
      '<h4>Localização</h4><p>Porto, Portugal</p>'
  },
  tamanhos: {
    title: 'Tamanhos',
    body: '<p>Consulte as nossas tabelas de tamanhos para uma melhor escolha.</p>' +
      '<h4>Roupa (adulto)</h4><p><strong>XS</strong> – Peito 82–86 cm, Cintura 64–68 cm, Ancas 88–92 cm<br>' +
      '<strong>S</strong> – Peito 86–90 cm, Cintura 68–72 cm, Ancas 92–96 cm<br>' +
      '<strong>M</strong> – Peito 90–94 cm, Cintura 72–76 cm, Ancas 96–100 cm<br>' +
      '<strong>L</strong> – Peito 94–98 cm, Cintura 76–80 cm, Ancas 100–104 cm<br>' +
      '<strong>XL</strong> – Peito 98–102 cm, Cintura 80–84 cm, Ancas 104–108 cm</p>' +
      '<h4>Roupa (criança)</h4><p>Consulte a tabela específica por peça. As nossas peças em crochet podem ter medidas únicas; em caso de dúvida contacte-nos.</p>' +
      '<p><em>Medidas em centímetros. Tolerância ± 2 cm.</em></p>'
      },
  personalizacao: {
    title: 'Pedido de personalização',
    body:
      '<form id="personalForm" class="personal-form">' +
      '<div class="form-group">' +
      '<label for="personalPhoto">Foto de referência (opcional)</label>' +
      '<input type="file" id="personalPhoto" name="photo" accept="image/*">' +
      '</div>' +
      '<div class="form-group">' +
      '<label for="personalDescription">Descrição da peça</label>' +
      '<textarea id="personalDescription" name="description" rows="4" placeholder="Descreva a peça que pretende, detalhes, acabamentos, etc." required></textarea>' +
      '</div>' +
      '<div class="form-group personal-colors-row">' +
      '<div class="personal-color">' +
      '<label for="primaryColor">Cor primária</label>' +
      '<select id="primaryColor" name="primaryColor" required>' +
      '<option value="" disabled selected>Escolha a cor</option>' +
      '<option value="bordeaux">Bordeaux</option>' +
      '<option value="creme">Creme</option>' +
      '<option value="areia">Areia</option>' +
      '<option value="branco">Branco</option>' +
      '<option value="preto">Preto</option>' +
      '<option value="azul-mar">Azul mar</option>' +
      '</select>' +
      '</div>' +
      '<div class="personal-color">' +
      '<label for="secondaryColor">Cor secundária</label>' +
      '<select id="secondaryColor" name="secondaryColor">' +
      '<option value="" selected>Opcional</option>' +
      '<option value="bordeaux">Bordeaux</option>' +
      '<option value="creme">Creme</option>' +
      '<option value="areia">Areia</option>' +
      '<option value="branco">Branco</option>' +
      '<option value="preto">Preto</option>' +
      '<option value="azul-mar">Azul mar</option>' +
      '</select>' +
      '</div>' +
      '</div>' +
      '<div class="form-group">' +
      '<span class="personal-size-label">Escolher tamanho</span>' +
      '<div class="personal-size-options">' +
      '<label><input type="radio" name="size" value="XS" required> XS</label>' +
      '<label><input type="radio" name="size" value="S"> S</label>' +
      '<label><input type="radio" name="size" value="M"> M</label>' +
      '<label><input type="radio" name="size" value="L"> L</label>' +
      '<label><input type="radio" name="size" value="XL"> XL</label>' +
      '</div>' +
      '</div>' +
      '<p class="personal-help-text">Se tiver dúvidas, <a href="#" data-info-modal="contactos">contacte-nos</a>!</p>' +
      '<button type="submit" class="cta-button personal-submit">Enviar pedido</button>' +
      '</form>'
  },
  envio: {
    title: 'Envio & Devoluções',
    body: '<p>Informações sobre entrega e devoluções.</p>' +
      '<h4>Envio</h4><p>O envio é feito por correio registado ou transportadora. O prazo médio é de 3 a 7 dias úteis após confirmação do pagamento. Os portes são calculados no checkout em função do peso e destino.</p>' +
      '<h4>Devoluções</h4><p>Pode devolver artigos em até 14 dias após a receção, desde que não tenham sido usados e estejam na embalagem original. O reembolso é processado no prazo de 14 dias após receção do artigo devolvido.</p>' +
      '<h4>Troca de tamanho</h4><p>Para troca de tamanho, contacte-nos. Enviaremos as instruções e a etiqueta de devolução quando aplicável.</p>' +
      '<p><em>Consulte os Termos de Serviço para condições completas.</em></p>'
  },
  faq: {
    title: 'FAQ',
    body: '<h4>Como encomendo?</h4><p>Adicione os artigos ao carrinho, vá a Finalizar compra e preencha os dados de entrega. No ambiente demonstrativo, a encomenda fica registada localmente.</p>' +
      '<h4>Quais os métodos de pagamento?</h4><p>Em modo demonstrativo não há pagamento real. Numa versão final do site poderão estar disponíveis MB Way, cartão e transferência.</p>' +
      '<h4>As peças são feitas à mão?</h4><p>Sim. As nossas peças de crochet são trabalhadas à mão com cuidado e qualidade.</p>' +
      '<h4>Posso encomendar uma peça por medida?</h4><p>Para pedidos especiais ou medidas personalizadas, contacte-nos através dos contactos indicados no site.</p>' +
      '<h4>Como cuido das peças em crochet?</h4><p>Recomendamos lavagem à mão em água fria ou tépida e secagem à sombra. Evite centrifugação e secar em máquina para preservar a forma e a fibra.</p>'
  }
};

function openInfoModal(id) {
  var data = INFO_MODALS[id];
  if (!data) return;
  var modal = document.getElementById('infoModal');
  var titleEl = document.getElementById('infoModalTitle');
  var bodyEl = document.getElementById('infoModalBody');
  if (!modal || !titleEl || !bodyEl) return;
  titleEl.textContent = data.title;
  bodyEl.innerHTML = data.body;
  // Inicializar interações específicas do modal de personalização
  if (id === 'personalizacao') {
    var form = document.getElementById('personalForm');
    if (form) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Pedido de personalização enviado (modo demonstrativo). Entraremos em contacto consigo pelos canais habituais.');
        closeInfoModal();
      });
    }
    // Reaplicar listeners para links de contactos dentro do modal
    initInfoModals();
  }
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeInfoModal() {
  var modal = document.getElementById('infoModal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function initInfoModals() {
  document.querySelectorAll('[data-info-modal]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      openInfoModal(this.getAttribute('data-info-modal'));
    });
  });
  var overlay = document.querySelector('#infoModal .auth-modal-overlay');
  var closeBtn = document.getElementById('infoModalClose');
  if (overlay) overlay.addEventListener('click', closeInfoModal);
  if (closeBtn) closeBtn.addEventListener('click', closeInfoModal);
}
