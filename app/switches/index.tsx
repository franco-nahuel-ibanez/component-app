import ThemeCard from '@/presentation/shared/ThemeCard';
import ThemedSwitch from '@/presentation/shared/ThemedSwitch';
import ThemedView from '@/presentation/shared/ThemedView';
import { useState } from 'react';

const Switches = () => {

  const [state, setState] = useState({
    isAcitve: true,
    isHungry: false,
    isHappy: true
  })

  return (
    <ThemedView margin className='mt-2'>
      {/**
        <Switch
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={state.isAcitve ? '#f5dd4b' : '#f4f3f4'}
          ios_backgroundColor="#3e3e3e"
          onValueChange={(value) => setState({ ...state, isAcitve: value })}
          value={state.isAcitve}
        />
       
       */}

      <ThemeCard>
        <ThemedSwitch
          value={state.isAcitve}
          text='Activo'
          className='mb-4'
          onValueChange={(value) => setState({ ...state, isAcitve: value })}
        />

        <ThemedSwitch
          value={state.isHungry}
          text='Hambriento'
          className='mb-4'
          onValueChange={(value) => setState({ ...state, isHungry: value })}
        />

        <ThemedSwitch
          value={state.isHappy}
          text='Contento'
          className='mb-4'
          onValueChange={(value) => setState({ ...state, isHappy: value })}
        />
      </ThemeCard>
    </ThemedView>
  );
};
export default Switches;
