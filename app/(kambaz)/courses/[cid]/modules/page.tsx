"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setModules,
  addModule,
  deleteModule,
  updateModule,
  editModule,
  type KambazModule,
} from "./reducer";
import * as coursesClient from "../../client";
import { RootState } from "../../../store";
import ModulesControls from "./ModulesControls";
import ModuleControlButtons from "./ModuleControlButtons";
import ListGroup from "react-bootstrap/ListGroup";
import ListGroupItem from "react-bootstrap/ListGroupItem";
import FormControl from "react-bootstrap/FormControl";
import { BsGripVertical } from "react-icons/bs";

export default function Modules() {
  const { cid } = useParams();
  const [moduleName, setModuleName] = useState("");
  const { modules } = useSelector((state: RootState) => state.modulesReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    coursesClient
      .findModulesForCourse(cid as string)
      .then((mods) => dispatch(setModules(mods)));
  }, [cid, dispatch]);

  const createModule = async () => {
    const newModule = await coursesClient.createModuleForCourse(cid as string, {
      name: moduleName,
      course: cid as string,
    });
    dispatch(addModule(newModule));
    setModuleName("");
  };

  const removeModule = async (moduleId: string) => {
    await coursesClient.deleteModule(moduleId);
    dispatch(deleteModule(moduleId));
  };

  const saveModule = async (module: KambazModule) => {
    await coursesClient.updateModule(module);
    dispatch(updateModule({ ...module, editing: false }));
  };

  return (
    <div id="wd-modules" className="wd-modules">
      <ModulesControls
        moduleName={moduleName}
        setModuleName={setModuleName}
        addModule={createModule}
      />

      <h3>Modules</h3>

      <ListGroup className="rounded-0">
        {modules.map((module: KambazModule) => (
          <ListGroupItem key={module._id} className="p-0 mb-3">
            <div className="p-3 bg-secondary text-white d-flex justify-content-between align-items-center">
              <BsGripVertical className="me-2 fs-3" />

              {!module.editing && module.name}
              {module.editing && (
                <FormControl
                  className="w-50 d-inline-block"
                  defaultValue={module.name}
                  onChange={(e) =>
                    dispatch(updateModule({ ...module, name: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveModule(module);
                  }}
                />
              )}

              <ModuleControlButtons
                moduleId={module._id}
                deleteModule={removeModule}
                editModule={(moduleId) => dispatch(editModule(moduleId))}
              />
            </div>

            {module.lessons && (
              <ListGroup className="rounded-0">
                {module.lessons.map((lesson, idx) => (
                  <ListGroupItem key={idx}>{lesson.name}</ListGroupItem>
                ))}
              </ListGroup>
            )}
          </ListGroupItem>
        ))}
      </ListGroup>
    </div>
  );
}
