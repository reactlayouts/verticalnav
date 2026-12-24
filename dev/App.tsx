import { useState } from 'react';
import './App.css'
import { useNavigationApi } from '../lib';
import type { ExampleItemType, ExampleName } from './examples/shared';
import { DefaultExample } from './examples/defaultExample';
import { SimpleExample } from './examples/simpleExample';

const examples = {
  'defaultExample': DefaultExample,
  'simpleExample': SimpleExample,
} as const;

const menuItems = Object.keys(examples).map((exampleName) => {
  return {
    label: exampleName,
    exampleName,
  } as ExampleItemType;
});

export function App() {
  const [exampleName, setExampleName] = useState<ExampleName>('defaultExample');
  const navigationApi = useNavigationApi();

  const Component = examples[exampleName];

  return (
    <>
      <Component
        {...navigationApi}
        menuItems={menuItems}
        setExampleName={setExampleName}

        // these should be overwritten by the examples
        renderMenuItem={(item) => item.label}
        selectItemId={(item) => item.label}
      >
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur quis quam purus. Ut ullamcorper velit sed ex finibus, ut laoreet lacus elementum. In hac habitasse platea dictumst. Nunc nunc ligula, euismod eu mi ut, consectetur ultrices orci. Aliquam erat volutpat. Pellentesque sodales mauris at efficitur interdum. Sed fermentum lacinia pulvinar. Vivamus blandit ultrices libero non finibus. Fusce fermentum et ante posuere laoreet. Integer mollis mi odio, a faucibus massa posuere sed. Vestibulum malesuada velit augue, vitae porta felis pretium ac.</p>
        <p>Pellentesque metus ex, porta sit amet facilisis quis, rutrum vel lacus. Ut bibendum, turpis vel viverra semper, orci ligula rhoncus quam, ac mattis sem ligula ut tellus. Phasellus mattis vitae orci vel blandit. Aliquam egestas id metus vel dictum. Etiam quis venenatis turpis, sit amet porttitor nunc. Sed at magna nec sem efficitur gravida. Duis et sollicitudin ante, nec cursus quam.</p>
        <p>Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sed tincidunt ligula. Ut sodales fringilla pulvinar. Maecenas finibus lectus nec purus lacinia dapibus. In iaculis vitae purus eu tincidunt. Nullam euismod justo lacus, eget tincidunt ex euismod suscipit. Nunc eu blandit erat. Vestibulum euismod at leo quis luctus. Aenean et feugiat ipsum, in fermentum ante. Cras dui nulla, porttitor at eros nec, rutrum blandit augue. Ut condimentum commodo justo, et vehicula ipsum efficitur at. Vivamus porttitor dapibus turpis. Curabitur quis ultricies nibh, vitae euismod neque.</p>
        <p>Vestibulum vitae tellus eget lectus cursus malesuada. Maecenas tincidunt posuere vestibulum. Donec vitae ipsum mattis, tincidunt erat vel, aliquet turpis. Aenean venenatis sit amet ex eu tristique. Sed tempor lacinia feugiat. Pellentesque a ultrices ante. Nam odio elit, sodales et efficitur at, rhoncus quis risus. Ut sed lectus hendrerit purus mattis hendrerit. Praesent sit amet risus dolor. Ut nec lobortis libero, ut tincidunt nibh.</p>
        <p>Maecenas congue venenatis libero sit amet rhoncus. Sed sed bibendum odio, sit amet consectetur erat. Nam vulputate justo non gravida maximus. Integer efficitur congue nisi, a tempor lectus vehicula vel. Praesent ornare turpis nec fringilla imperdiet. Suspendisse imperdiet orci nulla, nec congue nisl mattis ut. Phasellus scelerisque nisl dictum, cursus quam vitae, iaculis mauris. Nulla eu consequat nisl. Sed tincidunt sagittis justo, et dictum augue dignissim non. In hac habitasse platea dictumst. Sed pretium tellus ac sagittis vestibulum. Fusce porttitor vulputate accumsan. Mauris quam arcu, maximus nec sollicitudin ut, eleifend sit amet augue. Donec vel leo vehicula, consectetur urna id, feugiat ligula. Pellentesque non viverra libero. Quisque rutrum orci quis nunc commodo, ut ornare urna mollis. </p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur quis quam purus. Ut ullamcorper velit sed ex finibus, ut laoreet lacus elementum. In hac habitasse platea dictumst. Nunc nunc ligula, euismod eu mi ut, consectetur ultrices orci. Aliquam erat volutpat. Pellentesque sodales mauris at efficitur interdum. Sed fermentum lacinia pulvinar. Vivamus blandit ultrices libero non finibus. Fusce fermentum et ante posuere laoreet. Integer mollis mi odio, a faucibus massa posuere sed. Vestibulum malesuada velit augue, vitae porta felis pretium ac.</p>
        <p>Pellentesque metus ex, porta sit amet facilisis quis, rutrum vel lacus. Ut bibendum, turpis vel viverra semper, orci ligula rhoncus quam, ac mattis sem ligula ut tellus. Phasellus mattis vitae orci vel blandit. Aliquam egestas id metus vel dictum. Etiam quis venenatis turpis, sit amet porttitor nunc. Sed at magna nec sem efficitur gravida. Duis et sollicitudin ante, nec cursus quam.</p>
        <p>Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sed tincidunt ligula. Ut sodales fringilla pulvinar. Maecenas finibus lectus nec purus lacinia dapibus. In iaculis vitae purus eu tincidunt. Nullam euismod justo lacus, eget tincidunt ex euismod suscipit. Nunc eu blandit erat. Vestibulum euismod at leo quis luctus. Aenean et feugiat ipsum, in fermentum ante. Cras dui nulla, porttitor at eros nec, rutrum blandit augue. Ut condimentum commodo justo, et vehicula ipsum efficitur at. Vivamus porttitor dapibus turpis. Curabitur quis ultricies nibh, vitae euismod neque.</p>
        <p>Vestibulum vitae tellus eget lectus cursus malesuada. Maecenas tincidunt posuere vestibulum. Donec vitae ipsum mattis, tincidunt erat vel, aliquet turpis. Aenean venenatis sit amet ex eu tristique. Sed tempor lacinia feugiat. Pellentesque a ultrices ante. Nam odio elit, sodales et efficitur at, rhoncus quis risus. Ut sed lectus hendrerit purus mattis hendrerit. Praesent sit amet risus dolor. Ut nec lobortis libero, ut tincidunt nibh.</p>
        <p>Maecenas congue venenatis libero sit amet rhoncus. Sed sed bibendum odio, sit amet consectetur erat. Nam vulputate justo non gravida maximus. Integer efficitur congue nisi, a tempor lectus vehicula vel. Praesent ornare turpis nec fringilla imperdiet. Suspendisse imperdiet orci nulla, nec congue nisl mattis ut. Phasellus scelerisque nisl dictum, cursus quam vitae, iaculis mauris. Nulla eu consequat nisl. Sed tincidunt sagittis justo, et dictum augue dignissim non. In hac habitasse platea dictumst. Sed pretium tellus ac sagittis vestibulum. Fusce porttitor vulputate accumsan. Mauris quam arcu, maximus nec sollicitudin ut, eleifend sit amet augue. Donec vel leo vehicula, consectetur urna id, feugiat ligula. Pellentesque non viverra libero. Quisque rutrum orci quis nunc commodo, ut ornare urna mollis. </p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur quis quam purus. Ut ullamcorper velit sed ex finibus, ut laoreet lacus elementum. In hac habitasse platea dictumst. Nunc nunc ligula, euismod eu mi ut, consectetur ultrices orci. Aliquam erat volutpat. Pellentesque sodales mauris at efficitur interdum. Sed fermentum lacinia pulvinar. Vivamus blandit ultrices libero non finibus. Fusce fermentum et ante posuere laoreet. Integer mollis mi odio, a faucibus massa posuere sed. Vestibulum malesuada velit augue, vitae porta felis pretium ac.</p>
        <p>Pellentesque metus ex, porta sit amet facilisis quis, rutrum vel lacus. Ut bibendum, turpis vel viverra semper, orci ligula rhoncus quam, ac mattis sem ligula ut tellus. Phasellus mattis vitae orci vel blandit. Aliquam egestas id metus vel dictum. Etiam quis venenatis turpis, sit amet porttitor nunc. Sed at magna nec sem efficitur gravida. Duis et sollicitudin ante, nec cursus quam.</p>
        <p>Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sed tincidunt ligula. Ut sodales fringilla pulvinar. Maecenas finibus lectus nec purus lacinia dapibus. In iaculis vitae purus eu tincidunt. Nullam euismod justo lacus, eget tincidunt ex euismod suscipit. Nunc eu blandit erat. Vestibulum euismod at leo quis luctus. Aenean et feugiat ipsum, in fermentum ante. Cras dui nulla, porttitor at eros nec, rutrum blandit augue. Ut condimentum commodo justo, et vehicula ipsum efficitur at. Vivamus porttitor dapibus turpis. Curabitur quis ultricies nibh, vitae euismod neque.</p>
        <p>Vestibulum vitae tellus eget lectus cursus malesuada. Maecenas tincidunt posuere vestibulum. Donec vitae ipsum mattis, tincidunt erat vel, aliquet turpis. Aenean venenatis sit amet ex eu tristique. Sed tempor lacinia feugiat. Pellentesque a ultrices ante. Nam odio elit, sodales et efficitur at, rhoncus quis risus. Ut sed lectus hendrerit purus mattis hendrerit. Praesent sit amet risus dolor. Ut nec lobortis libero, ut tincidunt nibh.</p>
        <p>Maecenas congue venenatis libero sit amet rhoncus. Sed sed bibendum odio, sit amet consectetur erat. Nam vulputate justo non gravida maximus. Integer efficitur congue nisi, a tempor lectus vehicula vel. Praesent ornare turpis nec fringilla imperdiet. Suspendisse imperdiet orci nulla, nec congue nisl mattis ut. Phasellus scelerisque nisl dictum, cursus quam vitae, iaculis mauris. Nulla eu consequat nisl. Sed tincidunt sagittis justo, et dictum augue dignissim non. In hac habitasse platea dictumst. Sed pretium tellus ac sagittis vestibulum. Fusce porttitor vulputate accumsan. Mauris quam arcu, maximus nec sollicitudin ut, eleifend sit amet augue. Donec vel leo vehicula, consectetur urna id, feugiat ligula. Pellentesque non viverra libero. Quisque rutrum orci quis nunc commodo, ut ornare urna mollis. </p>
      </Component>
    </>
  )
};
