import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import MediaCarousel from '@/components/MediaCarousel';
afterEach(cleanup);
describe('gallery asset failure', () => {
  it('shows a truthful fallback instead of a broken photo', () => {
    render(<MediaCarousel items={[{type:'image',src:'/missing.jpg'}]} alt="Fictional vehicle" autoPlay={false}/>);
    fireEvent.error(screen.getByRole('img',{name:/Fictional vehicle.*photo 1/}));
    expect(screen.getByRole('status')).toHaveTextContent('Photo temporarily unavailable');
    expect(screen.queryByRole('img',{name:/Fictional vehicle.*photo 1/})).not.toBeInTheDocument();
  });
  it('does not suppress a separate available source after a failure', () => {
    const {rerender}=render(<MediaCarousel items={[{type:'image',src:'/missing.jpg'}]} alt="Fictional vehicle" autoPlay={false}/>);
    fireEvent.error(screen.getByRole('img',{name:/Fictional vehicle.*photo 1/}));
    rerender(<MediaCarousel items={[{type:'image',src:'/available.jpg'}]} alt="Fictional vehicle" autoPlay={false}/>);
    expect(screen.getByRole('img',{name:/Fictional vehicle.*photo 1/})).toHaveAttribute('src','/available.jpg');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});

