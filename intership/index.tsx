import React from 'react';
import { createRoot } from 'react-dom/client';
import { Deck, DefaultTemplate, Slide, FlexBox, Heading, SpectacleLogo } from 'spectacle'

const theme = {
  colors: {
    primary: '#f00',
    secondary: '#00f'
  },
  fontSizes: {
    h1: '64px',
    h2: '28px'
  }
}

const Presentation = () => (
  <Deck theme={theme} template={() => <DefaultTemplate />}>
    <Slide backgroundColor='primary'>
      <FlexBox height="100%">
        <Heading>Mes premiers pas dans la tech avec</Heading>
      </FlexBox>
    </Slide>
    <Slide>
      <FlexBox height="100%">
        <Heading fontSize="h2">Made with</Heading>
        <SpectacleLogo size={300} />
      </FlexBox>
    </Slide>

    <Slide>
      <FlexBox height="100%"></FlexBox>
        <Heading>WEEEEE</Heading>
    </Slide>
  </Deck>
);

createRoot(document.getElementById('app')!).render(<Presentation />);