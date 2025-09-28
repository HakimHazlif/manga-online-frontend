// import { fireEvent, render, screen } from '@testing-library/react';
// import MangaContentSection, { tabs } from './MangaContentSection';
// import { mangaTest } from '@/__test__/utils/fakeManga';
// import { renderWithProviders } from '@/__test__/utils/renderWithProviders';

// jest.mock('next/navigation', () => ({
//   useRouter: () => ({
//     push: jest.fn(),
//     replace: jest.fn(),
//     prefetch: jest.fn(),
//   }),
//   useSearchParams: () => ({
//     get: jest.fn(),
//     has: jest.fn(),
//     keys: jest.fn(),
//     entries: jest.fn(),
//     values: jest.fn(),
//     toString: jest.fn(),
//   }),
// }));

// describe('MangaContentSection Test', () => {
//   it('should render tabs', () => {
//     render(<MangaContentSection manga={mangaTest} />);

//     const tabButtons = screen.getAllByTestId('tab-button');

//     tabButtons.forEach((tab, i) => {
//       expect(tab).toBeInTheDocument();
//       expect(tab).toHaveTextContent(tabs[i].label);
//       if (i === 0) {
//         expect(tab).toHaveClass('border-primary-400 text-primary-400');
//         expect(tab).not.toHaveClass(
//           'border-transparent text-color-2 hover:text-white',
//         );
//       } else {
//         expect(tab).not.toHaveClass('border-primary-400 text-primary-400');
//         expect(tab).toHaveClass(
//           'border-transparent text-color-2 hover:text-white',
//         );
//       }
//     });
//   });

//   it('should handle tab click successfully', async () => {
//     renderWithProviders(<MangaContentSection manga={mangaTest} />);

//     const tabButtons = screen.getAllByTestId('tab-button');

//     fireEvent.click(tabButtons[1]);

//     tabButtons.forEach((tab, i) => {
//       if (i === 1) {
//         expect(tab).toHaveClass('border-primary-400 text-primary-400');
//         expect(tab).not.toHaveClass(
//           'border-transparent text-color-2 hover:text-white',
//         );
//       } else {
//         expect(tab).not.toHaveClass('border-primary-400 text-primary-400');
//         expect(tab).toHaveClass(
//           'border-transparent text-color-2 hover:text-white',
//         );
//       }
//     });

//     await user.click(tabButtons[2]);

//     tabButtons.forEach((tab, i) => {
//       if (i === 2) {
//         expect(tab).toHaveClass('border-primary-400 text-primary-400');
//         expect(tab).not.toHaveClass(
//           'border-transparent text-color-2 hover:text-white',
//         );
//       } else {
//         expect(tab).not.toHaveClass('border-primary-400 text-primary-400');
//         expect(tab).toHaveClass(
//           'border-transparent text-color-2 hover:text-white',
//         );
//       }
//     });
//   });
// });
