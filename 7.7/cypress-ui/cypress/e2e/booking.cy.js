describe('Бронирование билета', () => {
  it('выбирает фильм и свободное место в зале, найденном через админку', () => {
    cy.fixture('selectors').then((selectors) => {
      cy.fixture('credentials').then((credentials) => {
        cy.adminLogin(credentials.happy, selectors);
        cy.get(selectors.admin.hallList).first().should('be.visible').invoke('text').then((rawHallName) => {
          const hallName = rawHallName.trim();
          expect(hallName, 'название зала из админки').not.to.be.empty;

          cy.openFirstAvailableSeance(selectors, hallName);
          cy.get(selectors.booking.hallName).should('contain.text', hallName);
          cy.get(selectors.booking.seat).first().should('be.visible').click();
          cy.get(selectors.booking.selectedSeat).should('have.length', 1);
          cy.get(selectors.booking.bookButton).should('be.enabled');

          // Не создаём реальное бронирование в общей учебной базе: проверяем UI и перехватываем POST.
          cy.intercept('POST', '/client/scripts/reservation.php', {
            statusCode: 200,
            body: 'OK'
          }).as('reservation');
          cy.get(selectors.booking.bookButton).click();
          cy.wait('@reservation');
          cy.location('pathname').should('include', '/client/payment.php');
        });
      });
    });
  });
});
