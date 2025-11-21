import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from 'react';

type ReaderContextValue = {
  viewMode: 'vertical' | 'horizontal';
  setViewMode: Dispatch<SetStateAction<'vertical' | 'horizontal'>>;
};

const ReaderContext = createContext<ReaderContextValue | null>(null);

const ReaderContextProvider = ({ children }: { children: ReactNode }) => {
  const [viewMode, setViewMode] = useState<'vertical' | 'horizontal'>(
    'vertical',
  );

  return (
    <ReaderContext.Provider
      value={{
        viewMode,
        setViewMode,
      }}
    >
      {children}
    </ReaderContext.Provider>
  );
};

export const useReader = () => {
  return useContext(ReaderContext) as ReaderContextValue;
};

export default ReaderContextProvider;
