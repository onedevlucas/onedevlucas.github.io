(function (root) {
  'use strict';

  function isAvailable(date) {
    const { month, day } = root.BORailTime.parts(date);
    return month === 12 || (month === 1 && day <= 5);
  }

  root.BORailAdminGameSeason = Object.freeze({ isAvailable });
})(globalThis);
