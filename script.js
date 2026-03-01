document.addEventListener('DOMContentLoaded', function () {
	// Task 1: Button Click Event
	const btnClick = document.getElementById('btn-click');
	btnClick.addEventListener('click', function () {
		alert('Button Clicked Successfully');
	});

	// Task 2: Change Text on Click
	const paraUpdate = document.getElementById('para-update');
	const btnChange = document.getElementById('btn-change');
	btnChange.addEventListener('click', function () {
		paraUpdate.textContent = 'Text Updated Successfully';
	});

	// Task 3: Background Color Change
	const btnBg = document.getElementById('btn-bg');
	btnBg.addEventListener('click', function () {
		document.body.style.backgroundColor = '#e8f4fd';
	});

	// Task 4: Input Event (Live Typing)
	const liveInput = document.getElementById('live-input');
	const liveOutput = document.getElementById('live-output');
	liveInput.addEventListener('input', function (e) {
		liveOutput.textContent = e.target.value;
	});

	// Task 5: Mouse Events
	const box = document.getElementById('box');
	box.addEventListener('mouseenter', function () {
		box.classList.add('hovered');
	});
	box.addEventListener('mouseleave', function () {
		box.classList.remove('hovered');
	});

	// Task 6: Double Click Event
	const btnDbl = document.getElementById('btn-dbl');
	btnDbl.addEventListener('dblclick', function () {
		alert('Double Click Detected');
	});
});

