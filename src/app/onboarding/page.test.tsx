import React from 'react';
import { render, screen } from '@testing-library/react';
import WelcomePage from './page';
import { UserProvider } from '@/context/user-context';
import { DesignProvider } from '@/context/design-context';

// Mock next/link
jest.mock('next/link', () => {
    return ({ children, href }: { children: React.ReactNode, href: string }) => {
        return <a href={href}>{children}</a>
    }
});

describe('WelcomePage', () => {
  it('renders the welcome message and main features', () => {
    render(
        <DesignProvider>
            <UserProvider>
                <WelcomePage />
            </UserProvider>
        </DesignProvider>
    );

    // Check for the main headline
    expect(screen.getByText(/به Zee/)).toBeInTheDocument();
    expect(screen.getByText(/FitBox/)).toBeInTheDocument();

    // Check for feature cards
    expect(screen.getByText('تمرینات خود را ثبت کنید')).toBeInTheDocument();
    expect(screen.getByText('تغذیه هوشمند')).toBeInTheDocument();
    expect(screen.getByText('به چالش ها بپیوندید')).toBeInTheDocument();

    // Check for the call-to-action button
    const ctaButton = screen.getByRole('link', { name: /سفر خود را شروع کنید/i });
    expect(ctaButton).toBeInTheDocument();
    expect(ctaButton).toHaveAttribute('href', '/onboarding/goals');
  });
});
