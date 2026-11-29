import { testRule } from 'stylelint-test-rule-node';

const plugins = ['./index.mjs'];
const ruleName = 'csstools/use-nesting';

const message = (outside, inside) => `Expected "${outside}" inside "${inside}". (${ruleName})`;

const source = '.foo { color: blue; } .foo:hover, .foo:focus { color: rebeccapurple; } .foo:focus-within { color: red; }';
const sourceAtRule = '.foo { color: blue; } body .foo { color: rebeccapurple; } html .foo { color: red; }';
const sourceMedia = '.foo { color: blue; } @media (min-width: 960px) { .foo { color: rebeccapurple; } }';

/* Warnings */

testRule({
	plugins,
	ruleName,
	config: true,
	reject: [
		{
			code: source,
			message: message('.foo:hover, .foo:focus', '.foo'),
		},
		{
			code: sourceAtRule,
			message: message('body .foo', '.foo'),
		},
		{
			code: sourceMedia,
			message: message('@media (min-width: 960px)', '.foo'),
		},
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { except: /^:(hover|:focus)$/i }],
	accept: [
		{ code: source, description: 'except hover and focus' },
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { only: /^:focus-within$/i }],
	accept: [
		{ code: source, description: 'only focus-within' },
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { except: /^body$/i }],
	accept: [
		{ code: sourceAtRule, description: 'except body' },
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { only: /^html$/i }],
	accept: [
		{ code: sourceAtRule, description: 'only html' },
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { except: /foo$/i }],
	accept: [
		{ code: sourceMedia, description: 'except foo' },
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { only: /bar/i }],
	accept: [
		{ code: sourceMedia, description: 'only bar' },
	],
});

testRule({
	plugins,
	ruleName,
	config: 'always',
	accept: [
		{
			code: '.foo { color: blue; } .foo__bar { color: rebeccapurple; } .foo--bar { color: red; }',
			description: 'ignores similar rule names',
		},
	],
});

/* Fixes */

testRule({
	plugins,
	ruleName,
	config: 'always',
	fix: true,
	accept: [
		{ code: ':host { color: blue; } :host(.foo) { color: rebeccapurple; }', description: 'host selector' },
		{ code: '.foo::file-selector-button { color: blue; } .foo::file-selector-button:hover { color: rebeccapurple; }', description: 'file selector button' },
		{ code: '.foo { color: blue; } .foo__bar { color: rebeccapurple; } .foo--bar { color: red; }', description: 'similar rule names' },
		{ code: '.test-foo__bar {} .test-foo__bar svg, .test-qux__bar svg {}', description: 'similar rule names in selector list' },
		{ code: 'div { a {} &:hover a {} }', description: 'nested rule with nested rules' },
		{ code: '.a { button {} > button {} }', description: 'relative selector' },
	],
	reject: [
		{
			code: source,
			fixed: '.foo { color: blue; &:hover, &:focus { color: rebeccapurple; } &:focus-within { color: red; } }',
			message: message('.foo:hover, .foo:focus', '.foo'),
		},
		{
			code: '.foo { color: blue; } .foo[data-bar] { color: red; }',
			fixed: '.foo { color: blue; &[data-bar] { color: red; } }',
			message: message('.foo[data-bar]', '.foo'),
		},
		{
			code: sourceAtRule,
			fixed: '.foo { color: blue; body & { color: rebeccapurple; } html & { color: red; } }',
			message: message('body .foo', '.foo'),
		},
		{
			code: sourceMedia,
			fixed: '.foo { color: blue; @media (min-width: 960px) { color: rebeccapurple } }',
			message: message('@media (min-width: 960px)', '.foo'),
		},
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { except: /^:focus-within/i }],
	fix: true,
	reject: [
		{
			code: source,
			fixed: '.foo { color: blue; &:hover, &:focus { color: rebeccapurple; } } .foo:focus-within { color: red; }',
			message: message('.foo:hover, .foo:focus', '.foo'),
		},
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { except: ':focus-within' }],
	fix: true,
	reject: [
		{
			code: source,
			fixed: '.foo { color: blue; &:hover, &:focus { color: rebeccapurple; } } .foo:focus-within { color: red; }',
			message: message('.foo:hover, .foo:focus', '.foo'),
		},
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { only: /^:(hover|focus)$/i }],
	fix: true,
	reject: [
		{
			code: source,
			fixed: '.foo { color: blue; &:hover, &:focus { color: rebeccapurple; } } .foo:focus-within { color: red; }',
			message: message('.foo:hover, .foo:focus', '.foo'),
		},
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { only: [':hover', ':focus'] }],
	fix: true,
	reject: [
		{
			code: source,
			fixed: '.foo { color: blue; &:hover, &:focus { color: rebeccapurple; } } .foo:focus-within { color: red; }',
			message: message('.foo:hover, .foo:focus', '.foo'),
		},
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { except: /^html$/i }],
	fix: true,
	reject: [
		{
			code: sourceAtRule,
			fixed: '.foo { color: blue; body & { color: rebeccapurple; } } html .foo { color: red; }',
			message: message('body .foo', '.foo'),
		},
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { except: 'html' }],
	fix: true,
	reject: [
		{
			code: sourceAtRule,
			fixed: '.foo { color: blue; body & { color: rebeccapurple; } } html .foo { color: red; }',
			message: message('body .foo', '.foo'),
		},
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { only: /^body$/i }],
	fix: true,
	reject: [
		{
			code: sourceAtRule,
			fixed: '.foo { color: blue; body & { color: rebeccapurple; } } html .foo { color: red; }',
			message: message('body .foo', '.foo'),
		},
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { only: 'body' }],
	fix: true,
	reject: [
		{
			code: sourceAtRule,
			fixed: '.foo { color: blue; body & { color: rebeccapurple; } } html .foo { color: red; }',
			message: message('body .foo', '.foo'),
		},
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { syntax: 'scss' }],
	fix: true,
	reject: [
		{
			code: sourceAtRule,
			fixed: '.foo { color: blue; body & { color: rebeccapurple; } html & { color: red; } }',
			message: message('body .foo', '.foo'),
		},
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { syntax: 'scss', except: /^html$/i }],
	fix: true,
	reject: [
		{
			code: sourceAtRule,
			fixed: '.foo { color: blue; body & { color: rebeccapurple; } } html .foo { color: red; }',
			message: message('body .foo', '.foo'),
		},
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { syntax: 'scss', except: 'html' }],
	fix: true,
	reject: [
		{
			code: sourceAtRule,
			fixed: '.foo { color: blue; body & { color: rebeccapurple; } } html .foo { color: red; }',
			message: message('body .foo', '.foo'),
		},
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { syntax: 'scss', only: /^body$/i }],
	fix: true,
	reject: [
		{
			code: sourceAtRule,
			fixed: '.foo { color: blue; body & { color: rebeccapurple; } } html .foo { color: red; }',
			message: message('body .foo', '.foo'),
		},
	],
});

testRule({
	plugins,
	ruleName,
	config: ['always', { syntax: 'scss', only: 'body' }],
	fix: true,
	reject: [
		{
			code: sourceAtRule,
			fixed: '.foo { color: blue; body & { color: rebeccapurple; } } html .foo { color: red; }',
			message: message('body .foo', '.foo'),
		},
	],
});
