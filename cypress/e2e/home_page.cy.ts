describe('The Home Page', () => {
  // beforeEach(() => {});

  it('should clicking on the theme toggle change the theme successfully', () => {
    cy.visit('/');

    cy.get('[data-testid="theme-toggle"]').click();

    cy.get('body', { timeout: 1000 }).should(
      'have.css',
      'background-color',
      'rgb(255, 255, 238)',
    );
  });
});
