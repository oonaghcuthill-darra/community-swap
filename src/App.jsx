import { useState } from 'react';
import { AppContext } from './AppContext';
import Onboarding from './screens/Onboarding';
import Discover from './screens/Discover';
import CreateListing from './screens/CreateListing';
import ListingDetail from './screens/ListingDetail';
import Messaging from './screens/Messaging';
import Review from './screens/Review';
import Profile from './screens/Profile';

const SCREENS = {
  onboarding: Onboarding,
  discover: Discover,
  create: CreateListing,
  detail: ListingDetail,
  messaging: Messaging,
  review: Review,
  profile: Profile,
};

export default function App() {
  const [stack, setStack] = useState([{ screen: 'onboarding', params: {} }]);
  const [listingCover, setListingCover] = useState(null);
  const [newListingName, setNewListingName] = useState('');

  const current = stack[stack.length - 1];

  const navigate = (screen, params = {}) => {
    setStack(prev => [...prev, { screen, params }]);
  };

  const goBack = () => {
    setStack(prev => prev.length > 1 ? prev.slice(0, -1) : prev);
  };

  const replace = (screen, params = {}) => {
    setStack([{ screen, params }]);
  };

  const ScreenComponent = SCREENS[current.screen] || Discover;

  const ctx = { navigate, goBack, replace, listingCover, setListingCover, newListingName, setNewListingName };

  return (
    <AppContext.Provider value={ctx}>
      <div className="app-shell">
        <div className="phone">
          <ScreenComponent params={current.params} key={current.screen + JSON.stringify(current.params)} />
        </div>
      </div>
    </AppContext.Provider>
  );
}
