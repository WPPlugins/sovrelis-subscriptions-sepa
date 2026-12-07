( function () {
	if (
		typeof window.wp === 'undefined' ||
		! window.wp.plugins ||
		! window.wp.element ||
		! window.wp.data ||
		typeof window.wc === 'undefined' ||
		! window.wc.blocksCheckout ||
		typeof window.sovrelisSepaMandateData === 'undefined'
	) {
		return;
	}

	var registerPlugin = window.wp.plugins.registerPlugin;
	var createElement  = window.wp.element.createElement;
	var useState       = window.wp.element.useState;
	var useEffect      = window.wp.element.useEffect;
	var useSelect      = window.wp.data.useSelect;
	var dispatch       = window.wp.data.dispatch;
	var blocksCheckout = window.wc.blocksCheckout;
	var SlotComponent  = blocksCheckout.OrderMeta || blocksCheckout.ExperimentalOrderMeta;

	if ( ! SlotComponent ) {
		return;
	}

	var ERROR_ID = 'sovrelis-sepa-mandate';
	var cfg      = window.sovrelisSepaMandateData;

	function syncMandateState( isAccepted ) {
		var checkoutDispatch = dispatch( 'wc/store/checkout' );
		if ( checkoutDispatch && typeof checkoutDispatch.setExtensionData === 'function' ) {
			checkoutDispatch.setExtensionData( 'sovrelis-sepa', {
				mandate_accepted: Boolean( isAccepted ),
			} );
		}

		var validationDispatch = dispatch( 'wc/store/validation' );
		if ( validationDispatch ) {
			if ( isAccepted ) {
				if ( typeof validationDispatch.clearValidationError === 'function' ) {
					validationDispatch.clearValidationError( ERROR_ID );
				}
			} else if ( typeof validationDispatch.setValidationErrors === 'function' ) {
				var errorObj = {};
				errorObj[ ERROR_ID ] = {
					message: cfg.errorMessage,
					hidden: true,
				};
				validationDispatch.setValidationErrors( errorObj );
			}
		}
	}

	function SovrelisSepaMandateBlock() {
		var state       = useState( false );
		var accepted    = state[ 0 ];
		var setAccepted = state[ 1 ];

		var validationError = useSelect( function ( select ) {
			var store = select( 'wc/store/validation' );
			return store && store.getValidationError ? store.getValidationError( ERROR_ID ) : null;
		}, [] );

		useEffect(
			function () {
				syncMandateState( accepted );
			},
			[ accepted ]
		);

		var scheduleChildren = Array.isArray( cfg.summaryLines )
			? cfg.summaryLines.map( function ( line, idx ) {
					return createElement( 'li', { key: idx }, line );
			  } )
			: [];

		var showVisibleError = validationError && ! validationError.hidden;

		return createElement(
			SlotComponent,
			null,
			createElement(
				'div',
				{ className: 'sovrelis-sepa-mandate-box sovrelis-sepa-mandate-box--block' },
				createElement( 'h4', { className: 'sovrelis-sepa-mandate-title' }, cfg.title ),
				scheduleChildren.length > 0
					? createElement( 'ul', { className: 'sovrelis-sepa-mandate-schedule' }, scheduleChildren )
					: null,
				createElement( 'p', { className: 'sovrelis-sepa-mandate-legal' }, cfg.legalNotice ),
				createElement(
					'label',
					{ className: 'sovrelis-sepa-mandate-checkbox-label' },
					createElement( 'input', {
						type: 'checkbox',
						checked: accepted,
						onChange: function ( e ) {
							var checked = Boolean( e.target.checked );
							setAccepted( checked );
							syncMandateState( checked );
						},
					} ),
					createElement( 'span', null, cfg.checkboxLabel + ' *' )
				),
				showVisibleError
					? createElement(
							'div',
							{ className: 'sovrelis-sepa-mandate-error', role: 'alert' },
							validationError.message
					  )
					: null
			)
		);
	}

	registerPlugin( 'sovrelis-sepa-mandate', {
		render: SovrelisSepaMandateBlock,
		scope: 'woocommerce-checkout',
	} );
} )();