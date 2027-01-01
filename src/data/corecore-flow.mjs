/** The example on the corecore page, in the format of src/data/product-flows: one person, two companies, two permissions. */
const flow = (w) => ({
  title: w.title,
  story: w.story,
  steps: [
    { who: 'Deniz', does: w.signIn, screen: { title: w.companies, rows: [['Kuzey Mobilya', w.manager, 'plain'], ['Liman Kargo', w.member, 'plain']] } },
    { who: w.staff, does: w.ask, screen: { title: w.requests, rows: [['Kuzey Mobilya', w.one, 'wait'], ['Liman Kargo', w.one, 'wait']] } },
  ],
  choice: {
    title: w.choose,
    options: [
      { label: 'Kuzey Mobilya', steps: [
        { who: 'corecore', does: w.check, screen: { title: 'Kuzey Mobilya', rows: [[w.role, w.manager, 'plain'], [w.approve, w.can, 'ok']] } },
        { who: 'Deniz', does: w.approves, screen: { title: 'Kuzey Mobilya', rows: [[w.request, w.approved, 'ok'], [w.otherCompany, w.hidden, 'plain']] } },
      ] },
      { label: 'Liman Kargo', steps: [
        { who: 'corecore', does: w.check, screen: { title: 'Liman Kargo', rows: [[w.role, w.member, 'plain'], [w.approve, w.cannot, 'stop']] } },
        { who: 'Deniz', does: w.ownOnly, screen: { title: 'Liman Kargo', rows: [[w.own, w.visible, 'ok'], [w.others, w.hidden, 'plain']] } },
      ] },
    ],
  },
});

export const corecoreFlow = {
  'tr-TR': flow({
    title: 'Deniz iki şirkette çalışıyor', story: 'Deniz iki şirkete danışmanlık veriyor. Kuzey Mobilya’da yönetici, Liman Kargo’da üye. İki şirket de aynı uygulamayı kullanıyor.',
    signIn: 'Deniz tek hesapla giriş yapar ve iki şirketini görür.', companies: 'Deniz’in şirketleri', manager: 'Yönetici', member: 'Üye',
    staff: 'Çalışanlar', ask: 'Her şirkette bir çalışan izin ister.', requests: 'Bekleyen izin talepleri', one: '1 talep',
    choose: 'Deniz bir şirket seçer', check: 'corecore, Deniz’in bu şirketteki yetkisine bakar.', role: 'Deniz’in rolü', approve: 'İzin onaylama', can: 'Onaylayabilir', cannot: 'Onaylayamaz',
    approves: 'Deniz çalışanın izin talebini onaylar.', request: 'İzin talebi', approved: 'Onaylandı', otherCompany: 'Liman Kargo kayıtları', hidden: 'Görünmüyor',
    ownOnly: 'Deniz burada yalnız kendi talebini görür.', own: 'Kendi talebi', visible: 'Görünüyor', others: 'Çalışanın talebi',
  }),
  'en-GB': flow({
    title: 'Deniz works with two companies', story: 'Deniz advises two companies. At Kuzey Mobilya, Deniz is a manager. At Liman Kargo, Deniz is a member. Both companies use the same application.',
    signIn: 'Deniz signs in with one account and sees both companies.', companies: 'Companies of Deniz', manager: 'Manager', member: 'Member',
    staff: 'Employees', ask: 'One employee in each company asks for leave.', requests: 'Waiting leave requests', one: '1 request',
    choose: 'Deniz selects a company', check: 'corecore checks what Deniz may do in this company.', role: 'Role of Deniz', approve: 'Approving leave', can: 'Allowed', cannot: 'Not allowed',
    approves: 'Deniz approves the employee’s leave request.', request: 'Leave request', approved: 'Approved', otherCompany: 'Records of Liman Kargo', hidden: 'Not visible',
    ownOnly: 'Here Deniz sees only their own request.', own: 'Own request', visible: 'Visible', others: 'Request of the employee',
  }),
  'de-DE': flow({
    title: 'Deniz arbeitet für zwei Unternehmen', story: 'Deniz berät zwei Unternehmen. Bei Kuzey Mobilya hat Deniz die Leitung. Bei Liman Kargo ist Deniz Mitglied. Beide Unternehmen nutzen dieselbe Anwendung.',
    signIn: 'Deniz meldet sich mit einem Konto an und sieht beide Unternehmen.', companies: 'Unternehmen von Deniz', manager: 'Leitung', member: 'Mitglied',
    staff: 'Beschäftigte', ask: 'In jedem Unternehmen beantragt eine Person Urlaub.', requests: 'Offene Urlaubsanträge', one: '1 Antrag',
    choose: 'Deniz wählt ein Unternehmen', check: 'corecore prüft, was Deniz in diesem Unternehmen darf.', role: 'Rolle von Deniz', approve: 'Urlaub genehmigen', can: 'Erlaubt', cannot: 'Nicht erlaubt',
    approves: 'Deniz genehmigt den Urlaubsantrag.', request: 'Urlaubsantrag', approved: 'Genehmigt', otherCompany: 'Daten von Liman Kargo', hidden: 'Nicht sichtbar',
    ownOnly: 'Hier sieht Deniz nur den eigenen Antrag.', own: 'Eigener Antrag', visible: 'Sichtbar', others: 'Antrag der anderen Person',
  }),
};
