jQuery( function ( $ ) {
	var $checkbox = $( '#_sovrelis_sepa_enabled' );
	var $wrapper  = $( '.sovrelis-sepa-fields-wrapper' );

	if ( ! $checkbox.length || ! $wrapper.length ) {
		return;
	}

	function toggleSepaFields() {
		if ( $checkbox.is( ':checked' ) ) {
			$wrapper.slideDown( 150 );
		} else {
			$wrapper.slideUp( 150 );
		}
	}

	$checkbox.on( 'change', toggleSepaFields );
	toggleSepaFields();
} );