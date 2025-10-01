import React, { useMemo } from 'react';
import { Page } from 'zmp-ui';
// import bgApp4 from '../static/icons/bgApp4.png';
// import bgApp5 from '../static/icons/bgApp5.png';
const cdn = 'https://h5.zdn.vn/zapps/453391824665125369/18/assets/bgApp4.e998302b.png';

const Container = ({ children }: { children: React.ReactNode }) => {
    return <Page style={{ backgroundImage: `url(${cdn})` }}>{children}</Page>;
};

export default Container;
