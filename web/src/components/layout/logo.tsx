import * as React from 'react';
import { LocaleLink, useLocale, useNativeLocaleNames } from '../locale-helpers';

import LogoImage from '../ui/logo-image/logo-image';
import { isInterfaceLocale } from '../../services/localization';

interface Props {
  isReverse?: boolean;
}

const Logo = ({ isReverse }: Props) => {
  const nativeNames = useNativeLocaleNames();
  const [locale] = useLocale();

  return (
    <LocaleLink className="Logo" to="">
      <LogoImage isReverse={isReverse} />
      {!isInterfaceLocale(locale) ? <h3>{nativeNames[locale]}</h3> : ""}
    </LocaleLink>
  );
};

export default Logo;
