import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ContactPage from '@/pages/ContactPage';
import StickyMobileCTA from '@/components/StickyMobileCTA';
import { submitLead } from '@/lib/leads';
vi.mock('@/lib/leads', () => ({ submitLead: vi.fn() }));
vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

const path = '/contact?type=viewing&vehicle=hyundai-i10-2016-walsall';
function page() {
  render(<MemoryRouter initialEntries={[path]}><ContactPage /><StickyMobileCTA /></MemoryRouter>);
}
function fillForm() {
  fireEvent.change(screen.getByLabelText('Your name'), { target: { value: 'Test Buyer' } });
  fireEvent.change(screen.getByLabelText('Phone number'), { target: { value: '07123456789' } });
}
beforeEach(() => vi.clearAllMocks());
afterEach(cleanup);

describe('buyer-facing contact form', () => {
  it('prefills the viewing and car, keeps the mobile CTA car-specific, submits one lead with the ID', async () => {
    vi.mocked(submitLead).mockResolvedValue(undefined);
    page();
    expect(screen.getByLabelText('Enquiry type')).toHaveValue('viewing');
    expect(screen.getByLabelText('Vehicle of interest')).toHaveValue('hyundai-i10-2016-walsall');
    expect(screen.getByRole('link', { name: /^WhatsApp$/ }).getAttribute('href')).toContain('ET65%20TVL');
    fillForm();
    fireEvent.click(screen.getByRole('button', { name: 'Send enquiry' }));
    await waitFor(() => expect(screen.getByText('Your request has been recorded.')).toBeInTheDocument());
    expect(submitLead).toHaveBeenCalledTimes(1);
    expect(submitLead).toHaveBeenCalledWith(expect.objectContaining({ type: 'test_drive', vehicle_id: '1', vehicle_name: 'Hyundai i10', phone: '07123456789' }));
  });

  it('preserves typed details and offers retry after failure', async () => {
    vi.mocked(submitLead).mockRejectedValue(new Error('synthetic network error'));
    page(); fillForm();
    fireEvent.click(screen.getByRole('button', { name: 'Send enquiry' }));
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('could not record'));
    expect(screen.getByLabelText('Your name')).toHaveValue('Test Buyer');
    expect(screen.getByLabelText('Phone number')).toHaveValue('07123456789');
    expect(screen.getByRole('button', { name: 'Send enquiry' })).toBeEnabled();
  });
});
