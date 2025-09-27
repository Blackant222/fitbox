describe('Onboarding Flow', () => {
  it('successfully completes the full onboarding process', () => {
    // Start at the welcome page
    cy.visit('/onboarding');
    cy.contains('سفر خود را شروع کنید').click();
    cy.url().should('include', '/onboarding/goals');

    // Goals page
    cy.contains('افزایش عضله').click();
    cy.get('input[placeholder*="افزایش استقامت"]').type('بهبود انعطاف‌پذیری');
    cy.contains('button', 'بعدی').click();
    cy.url().should('include', '/onboarding/personal-info');

    // Personal info page
    cy.get('input#name').type('کاربر تستی');
    cy.get('input#weight').clear().type('75');
    cy.get('input#height').clear().type('180');
    cy.get('input#age').clear().type('28');
    cy.get('label[for="male"]').click();
    cy.contains('button', 'بعدی').click();
    cy.url().should('include', '/onboarding/dietary-preferences');

    // Dietary preferences page
    cy.get('label[for="dr-gluten-free"]').click();
    cy.get('label[for="fp-low-carb"]').click();
    cy.contains('button', 'بعدی').click();
    cy.url().should('include', '/onboarding/health-status');

    // Health status page
    cy.contains('button', 'بعدی').click();
    cy.url().should('include', '/onboarding/summary');

    // Summary page
    cy.contains('شما آماده‌اید!');
    cy.contains('کاربر تستی');
    cy.contains('افزایش عضله');
    cy.contains('75 کیلوگرم');
    cy.contains('بدون گلوتن');
    cy.contains('بزن بریم!').click();

    // Final redirection to dashboard
    cy.url().should('include', '/dashboard');
    cy.contains('خوش آمدی، کاربر تستی!');
  });
});
