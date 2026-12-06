/* Styles */
import './styles/icons.scss';

/* Scripts */
import type { IconsProps } from './scripts/icons-types';
import { icons } from '@/_core/data/icons';

export const Icon = (props: IconsProps) => {
	const { isBold, name, size } = props;
	const boldName = `${name}-bold`;
	const IconComponent = isBold && boldName in icons ? icons[boldName as IconNameType] : icons[name];
	const iconClass = 'icon-wrapper';

	// Create icon classes
	const iconClasses = [iconClass, `${iconClass}-${name}`];
	if (size) iconClasses.push(`${iconClass}-${size}`);

	return (
		<span className={iconClasses.join(' ')}>
			<IconComponent className={'icon'} aria-hidden={'true'} focusable={'false'} />
		</span>
	);
};
