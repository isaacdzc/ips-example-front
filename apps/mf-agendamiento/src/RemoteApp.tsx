import { Provider } from 'react-redux';
import { useState } from 'react';
import type { RemoteAppProps } from '@ips/shared-ui';
import { BookAppointmentPage } from './BookAppointmentPage';
import { createStore } from './store';

export default function RemoteApp(props: RemoteAppProps) {
  const [store] = useState(createStore);
  return <Provider store={store}><BookAppointmentPage {...props} /></Provider>;
}
