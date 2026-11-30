// function forbidRole(allowedRoles = []) {
//   return function (req, res, next) {
//     if (!req.user || !allowedRoles.includes(req.user.role)) {
//       return res.status(403).json({ message: 'אין לך הרשאה לבצע פעולה זו' });
//     }
//     next();
//   };
// }

// module.exports = forbidRole;
function forbidRole(allowedRoles = []) {
  return function (req, res, next) {

    console.log("USER FROM TOKEN:", req.user);
    console.log("ROLE:", req.user?.role);

    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'אין לך הרשאה לבצע פעולה זו'
      });
    }

    next();
  };
}

module.exports = forbidRole;