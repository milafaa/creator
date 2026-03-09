import { useState } from 'react'
import './App.css'

import Navbar from './components/Navbar/Navbar';
import Logo from './components/Navbar/Logo';
import Search from './components/Search/Search';
import NumResult from './components/Search/NumResult';
import Main from './components/Layout/Main';
import Box from './components/Layout/Box';
import CreatorList from './components/Creator/CreatorList';
import CreatorDetail from './components/Creator/CreatorDetail';

import { creatorData } from './data/creatorData';
import type { Creator } from './types/creator';

export default function App() {
  const [query, setQuery] = useState<string>('');
  const [creators] = useState<Creator[]>(creatorData);
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(creatorData[0]);
  const [isOpen1, setIsOpen1] = useState<boolean>(true);
  const [isOpen2, setIsOpen2] = useState<boolean>(true);

  const filteredCreators = creators.filter((creator) =>
  creator.title.toLowerCase().includes(query.toLowerCase())
  );

  function handleSelectedCreator(id: number): void {
    const newCreator = creators.find((creator) => creator.mal_id === id) || null;
    setSelectedCreator(newCreator);
}

  return (
    <>
      <Navbar>
        <Logo />
      </Navbar>

      <Search query={query} setQuery={setQuery}>
        <NumResult filteredCreators={filteredCreators} />
      </Search>
            
      <Main>
        <Box isOpen={isOpen1} onToggle={() => setIsOpen1((open) => !open)}>
          <CreatorList
            filteredCreators={filteredCreators}
            onSelectedCreator={handleSelectedCreator}
            selectedCreator={selectedCreator}
          />
        </Box>

        <Box isOpen={isOpen2} onToggle={() => setIsOpen2((open) => !open)}>
          {selectedCreator && (
          <CreatorDetail
            selectedCreator={selectedCreator}
          />
          )}
        </Box>
      </Main>
    </>
  );
}